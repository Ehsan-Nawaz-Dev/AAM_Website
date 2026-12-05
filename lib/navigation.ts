"use client";

/**
 * In-page navigation for "/#section" links. Returns true when it handled the
 * navigation (i.e. we are already on the homepage), so callers can
 * preventDefault. Respects reduced motion via the CSS scroll-behavior.
 */
export function scrollToHref(href: string): boolean {
  if (typeof window === "undefined") return false;
  const url = new URL(href, window.location.href);
  if (url.pathname !== window.location.pathname) return false;

  const id = url.hash.replace("#", "");
  const target = id ? document.getElementById(id) : null;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (target) {
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  }
  window.history.pushState(null, "", id ? `#${id}` : url.pathname);
  return true;
}
