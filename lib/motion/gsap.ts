"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * True when the visitor allows motion (the boot script set `reveal`) and the
 * hero failsafe (`hero-off`) has not kicked in.
 */
export function motionEnabled(): boolean {
  if (typeof document === "undefined") return false;
  const root = document.documentElement;
  return root.classList.contains("reveal") && !root.classList.contains("hero-off");
}

export { gsap, ScrollTrigger };
