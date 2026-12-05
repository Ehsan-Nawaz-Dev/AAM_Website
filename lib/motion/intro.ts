"use client";

/**
 * Coordinates the page intro: the loader signals when it starts to exit so
 * the header and hero can animate in underneath it. When the loader is
 * skipped (repeat visit in the same session) the signal fires immediately.
 */

declare global {
  interface Window {
    __aamIntro?: boolean;
  }
}

const EVENT = "aam:intro";

export function signalIntro(): void {
  if (typeof window === "undefined" || window.__aamIntro) return;
  window.__aamIntro = true;
  window.dispatchEvent(new Event(EVENT));
}

/** Run `cb` once the intro may play. Returns an unsubscribe function. */
export function onIntro(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.__aamIntro) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(EVENT, handler, { once: true });
  return () => window.removeEventListener(EVENT, handler);
}
