"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { brand } from "@/data/images";
import { gsap } from "@/lib/motion/gsap";
import { signalIntro } from "@/lib/motion/intro";

/**
 * Branded first-visit loader (~1.6s). Skipped for repeat visits in the same
 * session and for visitors who prefer reduced motion. Hidden by CSS unless
 * JS + motion are available, with a CSS failsafe exit (globals.css).
 */
export function Loader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    const skip = !html.classList.contains("motion") || html.classList.contains("loader-skip") || html.classList.contains("motion-off");
    if (skip || !root) {
      signalIntro();
      return;
    }

    try {
      sessionStorage.setItem("aam-loaded", "1");
    } catch {
      /* storage unavailable — loader simply shows again next time */
    }

    let cancelled = false;
    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
      window.setTimeout(resolve, 1400); // never wait long
    });

    const tl = gsap.timeline();
    tl.fromTo(logoRef.current, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "expo.inOut" })
      .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: "power2.inOut" }, 0.05)
      .addPause("+=0.05", () => {
        void pageReady.then(() => {
          if (!cancelled) tl.resume();
        });
      })
      .to(logoRef.current, { y: -18, opacity: 0, duration: 0.45, ease: "power2.in" })
      .to(root, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.9,
        ease: "expo.inOut",
        onStart: signalIntro,
        onComplete: () => {
          root.style.display = "none";
        },
      }, "-=0.15");

    return () => {
      cancelled = true;
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="site-loader fixed inset-0 z-[100] flex-col items-center justify-center bg-white"
      aria-hidden="true"
    >
      <div ref={logoRef} className="relative">
        <Image src={brand.logo} alt="" sizes="(min-width: 640px) 224px, 176px" className="h-auto w-44 sm:w-56" loading="eager" />
      </div>
      <span className="mt-8 block h-[2px] w-40 overflow-hidden bg-navy-900/10">
        <span ref={barRef} className="block h-full w-full origin-left scale-x-0 bg-spectrum" />
      </span>
    </div>
  );
}
