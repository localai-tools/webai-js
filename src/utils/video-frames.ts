/** Decode uniformly sampled video frames on the UI thread. Models receive still frames, not audio. */
export async function sampleVideoFrames(file: Blob, options: { frameCount?: number; signal?: AbortSignal } = {}): Promise<{ frames: Blob[]; fps: number; durationSeconds: number }> {
  let count = options.frameCount ?? 8;
  if (!Number.isInteger(count) || count < 2 || count > 64) throw new Error('Choose 2–64 video frames.');
  const video = document.createElement('video');
  const url = URL.createObjectURL(file);
  video.preload = 'auto'; video.muted = true; video.playsInline = true;
  const wait = (event: string, action: () => void) => new Promise<void>((resolve, reject) => {
    const cleanup = () => { clearTimeout(timer); video.removeEventListener(event, done); video.removeEventListener('error', failed); options.signal?.removeEventListener('abort', aborted); };
    const done = () => { cleanup(); resolve(); };
    const failed = () => { cleanup(); reject(new Error('This browser could not decode the video.')); };
    const aborted = () => { cleanup(); reject(options.signal?.reason ?? new DOMException('Aborted', 'AbortError')); };
    const timer = setTimeout(() => { cleanup(); reject(new Error('Video decoding timed out.')); }, 30000);
    video.addEventListener(event, done, { once: true }); video.addEventListener('error', failed, { once: true }); options.signal?.addEventListener('abort', aborted, { once: true });
    if (options.signal?.aborted) aborted(); else action();
  });
  try {
    await wait('loadeddata', () => { video.src = url; video.load(); });
    if (!Number.isFinite(video.duration) || video.duration <= 0 || !video.videoWidth || !video.videoHeight) throw new Error('Use a video with a finite duration and decodable frames.');
    count=Math.min(count,Math.floor(video.duration*60));
    if(count<2)throw new Error('Choose a video at least 1/30 second long.');
    const canvas = document.createElement('canvas'), scale = Math.min(1, 1024 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale)); canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const context = canvas.getContext('2d'); if (!context) throw new Error('Video frame canvas is unavailable.');
    const frames: Blob[] = [];
    for (let index = 0; index < count; index++) {
      options.signal?.throwIfAborted(); const time = index * video.duration / count;
      if (Math.abs(video.currentTime - time) > 0.00001) await wait('seeked', () => { video.currentTime = time; });
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      frames.push(await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not encode a sampled frame.')), 'image/png')));
    }
    options.signal?.throwIfAborted();
    return { frames, fps: count / video.duration, durationSeconds: video.duration };
  } finally { video.pause(); video.removeAttribute('src'); video.load(); URL.revokeObjectURL(url); }
}
