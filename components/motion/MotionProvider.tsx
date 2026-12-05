"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { initMotion } from "@/lib/motion/presets";
import { ScrollTrigger } from "@/lib/motion/gsap";

/**
 * Boots the declarative scroll-animation system for the current route.
 * Renders nothing. Re-initialises on client-side navigation.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("motion") || html.classList.contains("motion-off")) {
      html.classList.add("motion-ready");
      return;
    }

    let ctx: ReturnType<typeof initMotion> | null = null;
    try {
      ctx = initMotion(document.body);
      html.classList.add("motion-ready");
    } catch (error) {
      // Never leave content hidden if animation setup fails.
      html.classList.add("motion-off");
      console.error("[motion] init failed", error);
    }

    // If the visitor switches on "reduce motion" mid-visit, reveal everything.
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (!mq.matches) return;
      html.classList.add("motion-off");
      ctx?.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
