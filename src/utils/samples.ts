import type { WebAIWorkerSample, WebAIWorkerSampleAsset } from './types';

/** Bind an asset to a top-level input field or an RFC6901 JSON Pointer.
 * Nested parents must already exist; prototype keys and sparse array writes are rejected.
 */
export function bindWorkerSampleAsset(input: Record<string, unknown>, field: string, value: unknown): void {
  const keys = field.startsWith('/') ? field.slice(1).split('/').map(key => {
    if (/~(?:[^01]|$)/.test(key)) throw new Error('Invalid sample asset JSON Pointer');
    return key.replace(/~1/g, '/').replace(/~0/g, '~');
  }) : [field];
  if (keys.some(key => !key || ['__proto__', 'prototype', 'constructor'].includes(key))) throw new Error('Unsafe sample asset field');
  let parent: Record<string, unknown> | unknown[] = input;
  for (let index = 0; index < keys.length; index++) {
    const key = keys[index];
    if (Array.isArray(parent) && (!/^(0|[1-9][0-9]*)$/.test(key) || Number(key) >= parent.length)) throw new Error('Sample asset array index is out of bounds');
    if (index === keys.length - 1) {
      (parent as Record<string, unknown>)[key] = value;
    } else {
      if (!Object.hasOwn(parent, key)) throw new Error('Sample asset path does not exist');
      const next = (parent as Record<string, unknown>)[key];
      if (next === null || typeof next !== 'object' || ArrayBuffer.isView(next)) throw new Error('Sample asset parent must be an object or array');
      parent = next as Record<string, unknown> | unknown[];
    }
  }
}

/** Download and verify the original encoded sample bytes, suitable for File inputs. */
export async function fetchWorkerSampleAsset(asset: WebAIWorkerSampleAsset, options: { signal?: AbortSignal; url?: string } = {}): Promise<ArrayBuffer> {
  const response = await fetch(options.url ?? asset.url, { signal: options.signal, referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error(`Sample download failed: ${asset.field} (${response.status})`);
  const bytes = await response.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-1', bytes);
  const sha1 = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
  if (bytes.byteLength !== asset.size || sha1 !== asset.sha1) throw new Error(`Sample integrity check failed: ${asset.field}`);
  options.signal?.throwIfAborted();
  return bytes;
}

/** Lossless same-rate mono PCM path; compressed, multichannel or resampled audio uses Web Audio. */
export function decodePcmWav(buffer: ArrayBuffer, sampleRate: number): Float32Array | undefined {
  const view = new DataView(buffer);
  const text = (at: number) => String.fromCharCode(...new Uint8Array(buffer, at, 4));
  if (buffer.byteLength < 44 || text(0) !== "RIFF" || text(8) !== "WAVE" || view.getUint32(4, true) + 8 > buffer.byteLength) return;
  let format = 0, channels = 0, rate = 0, bits = 0, dataOffset = 0, dataLength = 0;
  for (let at = 12; at + 8 <= buffer.byteLength;) {
    const length = view.getUint32(at + 4, true), end = at + 8 + length;
    if (end > buffer.byteLength) return;
    if (text(at) === "fmt " && length >= 16) {
      format = view.getUint16(at + 8, true); channels = view.getUint16(at + 10, true);
      rate = view.getUint32(at + 12, true); bits = view.getUint16(at + 22, true);
    } else if (text(at) === "data") { dataOffset = at + 8; dataLength = length; }
    at = end + (length % 2);
  }
  if (channels !== 1 || rate !== sampleRate || !dataOffset || !dataLength || !((format === 1 && bits === 16) || (format === 3 && bits === 32))) return;
  const stride = bits / 8;
  if (dataLength % stride) return;
  const audio = new Float32Array(dataLength / stride);
  for (let i = 0; i < audio.length; i++) audio[i] = format === 3 ? view.getFloat32(dataOffset + i * stride, true) : view.getInt16(dataOffset + i * stride, true) / 32768;
  if (!audio.every(Number.isFinite)) throw Error("Invalid nonfinite PCM audio.");
  return audio;
}

/** Fetch a reusable sample without loading inference weights. Call dispose after generation. */
export async function prepareWorkerSample(
  sample: WebAIWorkerSample,
  options: { signal?: AbortSignal; resolveAssetUrl?: (asset: WebAIWorkerSampleAsset) => string } = {},
): Promise<{ request: { userInput: Record<string, unknown>; modelConfig: Record<string, unknown>; generateConfig: Record<string, unknown> }; dispose: () => void }> {
  const userInput = structuredClone(sample.userInput);
  const urls: string[] = [];
  const dispose = () => { for (const url of urls.splice(0)) URL.revokeObjectURL(url); };
  try {
    for (const asset of sample.assets) {
      const bytes = await fetchWorkerSampleAsset(asset, { signal: options.signal, url: options.resolveAssetUrl?.(asset) });
      options.signal?.throwIfAborted();
      if (asset.encoding === 'blob-url') {
        const url = URL.createObjectURL(new Blob([bytes], { type: asset.mediaType }));
        urls.push(url);
        bindWorkerSampleAsset(userInput, asset.field, url);
      } else if (asset.encoding === 'encoded-bytes') {
        bindWorkerSampleAsset(userInput, asset.field, new Uint8Array(bytes));
      } else if (asset.encoding === 'audio-pcm-f32') {
        if (!asset.sampleRate || !Number.isInteger(asset.sampleRate) || asset.sampleRate <= 0) throw new Error('Sample audio requires a valid sampleRate.');
        const exact = decodePcmWav(bytes, asset.sampleRate);
        if (exact) {
          bindWorkerSampleAsset(userInput, asset.field, exact);
          continue;
        }
        const context = new AudioContext();
        let decoded: AudioBuffer;
        try { decoded = await context.decodeAudioData(bytes); } finally { await context.close(); }
        const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * asset.sampleRate), asset.sampleRate);
        const source = offline.createBufferSource();
        source.buffer = decoded;
        source.connect(offline.destination);
        source.start();
        const rendered = await offline.startRendering();
        // Band-limited resampling can overshoot the normalized PCM range even
        // when the original file is valid. Keep strict adapters' input in range.
        const pcm = rendered.getChannelData(0).slice();
        for (let i = 0; i < pcm.length; i++) {
          if (!Number.isFinite(pcm[i])) throw Error("Invalid nonfinite PCM audio.");
          pcm[i] = Math.max(-1, Math.min(1, pcm[i]));
        }
        bindWorkerSampleAsset(userInput, asset.field, pcm);
      } else throw new Error(`Unsupported sample encoding: ${asset.encoding}`);
      options.signal?.throwIfAborted();
    }
    return { request: { userInput, modelConfig: structuredClone(sample.modelConfig), generateConfig: structuredClone(sample.generateConfig) }, dispose };
  } catch (error) { dispose(); throw error; }
}
