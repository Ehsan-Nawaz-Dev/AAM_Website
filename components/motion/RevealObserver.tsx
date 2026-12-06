"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades `[data-reveal]` blocks in as they enter the viewport (the design's
 * 240ms "surface-enter" motion), and starts `[data-reveal-stagger]` lists
 * and `[data-reveal="clip"]` image wipes (see globals.css). Hidden states only apply while <html> has
 * the `reveal` class, which the boot script sets when motion is allowed.
 * Re-scans on every route change so client-side navigations reveal too.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed]), [data-reveal-stagger]:not([data-revealed])");
    if (!("IntersectionObserver" in window)) {
      root.classList.add("reveal-off");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    root.classList.add("reveal-ready");
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
