/**
 * Demo-video preloader.
 *
 * The demo clips used to "play, freeze for a long time, then resume" on a cold
 * cache (e.g. right after a reboot): with a plain streaming <video src> the
 * browser pulls byte-ranges from the Vite dev server *during* playback, and any
 * hiccup in that serving starves the decoder.
 *
 * Fix: download the whole file once via fetch() into a Blob and play from an
 * object URL. After that single up-front GET the entire clip lives in memory,
 * so playback is completely independent of the dev server and the disk cache —
 * it physically cannot underrun. We prefetch all clips at app start, so by the
 * time the presenter reaches a demo the file is already resident.
 */

const cache = new Map<string, Promise<string>>();

/** Fully download `src` and resolve to an in-memory object URL (cached). */
export function loadVideoBlob(src: string): Promise<string> {
  let p = cache.get(src);
  if (!p) {
    p = fetch(src)
      .then((r) => {
        if (!r.ok) throw new Error(`video fetch failed: ${r.status}`);
        return r.blob();
      })
      .then((b) => URL.createObjectURL(b))
      .catch((e) => {
        // allow a later retry instead of caching a rejected promise forever
        cache.delete(src);
        throw e;
      });
    cache.set(src, p);
  }
  return p;
}

/** Kick off (and cache) downloads for every clip; failures are swallowed. */
export function prefetchVideos(srcs: Array<string | undefined>): void {
  srcs.forEach((s) => {
    if (s) loadVideoBlob(s).catch(() => {});
  });
}
