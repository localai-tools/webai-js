/** Shared primary-first artifact transport; generated inline into standalone workers. */
export function createModelBackupFetch(fetchOriginal: typeof fetch = globalThis.fetch.bind(globalThis), pinned?: {repository: string; revision: string; primaryHeadersTimeoutMs?: number; primaryUnavailableUntil?: Record<string, number>}): typeof fetch {
  const scope = globalThis;
  const base = 'https://assets.localai.tools/models/backup/v1/';
  async function mirrorUrl(url: string): Promise<string | null> {
    const parsed = new URL(url);
    if (['cdn.jsdelivr.net', 'esm.sh'].includes(parsed.hostname) && /@[0-9]+\.[0-9]+\.[0-9]+/.test(parsed.pathname)) return `${base}runtime/v2/${parsed.hostname}${parsed.pathname}${parsed.search}`;
    const listing = parsed.hostname === 'huggingface.co' && parsed.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);
    if (listing) return `${base}hf/${listing[1]}/${listing[2]}/_files.v2.json`;
    const hf = parsed.hostname === 'huggingface.co' && parsed.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);
    if (hf) {
      const revision = /^[a-f0-9]{40}$/i.test(hf[2]) ? hf[2]
        : pinned?.repository.replace(/^https:\/\/huggingface.co\//,'') === hf[1] && /^[a-f0-9]{40}$/i.test(pinned.revision) ? pinned.revision : null;
      if (!revision) return null;
      return `${base}hf/${hf[1]}/${revision}/${hf[3]}`;
    }
    // Owned conversions have an immutable content revision and a separate backup
    // namespace. Do not redirect user media or recursively redirect backup URLs.
    const ownedConversion = parsed.hostname === 'assets.localai.tools' && /^\/models\/converted\/v1\/[a-z0-9-]+\/[a-f0-9]{40}\/.+/i.test(parsed.pathname);
    // Only model download hosts; image/audio user inputs and runtime/CDN imports are untouched.
    if (!ownedConversion && !['raw.githubusercontent.com', 'github.com', 'storage.googleapis.com', 'dl.fbaipublicfiles.com', 'download.openmmlab.com', 'drive.usercontent.google.com', 'download.pytorch.org'].includes(parsed.hostname)) return null;
    if (!ownedConversion && !/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(parsed.pathname) && !parsed.hostname.startsWith('drive.')) return null;
    parsed.hash = '';
    const hash = Array.from(new Uint8Array(await scope.crypto.subtle.digest('SHA-256', new TextEncoder().encode(parsed.href))), n => n.toString(16).padStart(2, '0')).join('');
    const filename = encodeURIComponent(decodeURIComponent(parsed.pathname.split('/').pop() || 'artifact'));
    return `${base}url/${hash}/${filename}`;
  }
  async function fetchWithBackup(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const request = new Request(input, init);
    if (!['GET', 'HEAD'].includes(request.method)) return fetchOriginal(input, init);
    let backup: string | null;
    try { backup = await mirrorUrl(request.url); } catch { return fetchOriginal(input, init); }
    if (!backup) return fetchOriginal(input, init);
    const cancelled = () => { if (request.signal.aborted) throw request.signal.reason ?? new DOMException('Aborted', 'AbortError'); };
    const host = scope.location?.hostname;
    if ((host === 'localhost' || host === '127.0.0.1' || host === '[::1]') &&
        !request.headers.has('if-range') && !request.headers.has('authorization')) {
      const local = new URL('/api/dev-model-artifacts', scope.location.origin);
      local.searchParams.set('key', backup.slice(base.length));
      const headers = new Headers();
      const range = request.headers.get('range');
      if (range) headers.set('range', range);
      try {
        const response = await fetchOriginal(local, {
          method: request.method, headers, signal: request.signal, credentials: 'omit',
          mode: 'same-origin', redirect: 'error', cache: 'no-store',
        });
        if (response.ok && response.headers.get('cross-origin-resource-policy') === 'same-origin') return response;
        await response.body?.cancel();
      } catch {
        cancelled();
      }
    }
    const mirror = async (offset = 0) => {
      cancelled();
      const headers = new Headers();
      for (const name of ['accept', 'range', 'if-range']) if (request.headers.has(name)) headers.set(name, request.headers.get(name)!);
      if (offset) {
        const range = request.headers.get('range');
        const match = range?.match(/^bytes=(\d+)-(\d*)$/);
        if (range && !match) throw new Error('Cannot resume a nonstandard model byte range');
        headers.set('range', `bytes=${Number(match?.[1] ?? 0) + offset}-${match?.[2] ?? ''}`);
      }
      const response = await fetchOriginal(backup, {method: request.method, headers, signal: request.signal, credentials: 'omit', redirect: 'follow'});
      if (!response.ok) throw new Error(`Model backup download failed (${response.status})`);
      if (offset) {
        const expected = Number(request.headers.get('range')?.match(/^bytes=(\d+)-/)?.[1] ?? 0) + offset;
        if (response.status !== 206 || !response.headers.get('content-range')?.startsWith(`bytes ${expected}-`)) {
          await response.body?.cancel();
          throw new Error('Model backup did not honor the resume byte range');
        }
      }
      return response;
    };
    const timeoutMs = request.headers.has('authorization') ? undefined : pinned?.primaryHeadersTimeoutMs;
    const origin = new URL(request.url).origin;
    const unavailable = timeoutMs && pinned ? (pinned.primaryUnavailableUntil ??= {}) : undefined;
    if (unavailable && unavailable[origin] > Date.now()) return mirror();
    let response: Response;
    try {
      if (timeoutMs && unavailable) {
        const controller = new AbortController();
        const signal = AbortSignal.any([request.signal, controller.signal]);
        const timer = setTimeout(() => {
          unavailable[origin] = Date.now() + 60_000;
          controller.abort(new DOMException('Original artifact response timed out', 'TimeoutError'));
        }, timeoutMs);
        try {
          response = await fetchOriginal(input, { ...init, signal });
        } finally {
          clearTimeout(timer);
        }
      } else {
        response = await fetchOriginal(input, init);
      }
      cancelled();
      if (!response.ok) throw new Error(`Upstream model download failed (${response.status})`);
    }
    catch (primaryError) {
      cancelled();
      try { return await mirror(); } catch (backupError) { throw new AggregateError([primaryError, backupError], 'Both original model source and LocalAI backup failed'); }
    }
    if (request.method === 'HEAD' || !response.body) return response;
    // Continue a broken transfer from the exact byte offset; never duplicate an emitted chunk.
    let reader = response.body.getReader(), loaded = 0, recovered = false;
    const stream = new ReadableStream({
      async pull(controller) {
        try {
          cancelled();
          let chunk;
          try { chunk = await reader.read(); }
          catch (primaryError) {
            cancelled();
            if (recovered) throw primaryError;
            recovered = true;
            try { const fallback = await mirror(loaded); reader = fallback.body!.getReader(); chunk = await reader.read(); }
            catch (backupError) { throw new AggregateError([primaryError, backupError], 'Original model transfer and backup resume failed'); }
          }
          if (chunk.done) controller.close();
          else { loaded += chunk.value.byteLength; controller.enqueue(chunk.value); }
        } catch (error) { controller.error(error); }
      },
      cancel(reason) { return reader.cancel(reason); },
    });
    const wrapped = new Response(stream, {status: response.status, statusText: response.statusText, headers: response.headers});
    Object.defineProperty(wrapped, 'url', {value: response.url || request.url});
    return wrapped;
  }
  return Object.assign(fetchWithBackup, {localaiModelBackup: true});
}
export function fetchModelArtifact(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  return createModelBackupFetch()(input, init);
}
