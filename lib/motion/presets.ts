"use client";

import { gsap, ScrollTrigger } from "./gsap";

/**
 * Declarative scroll-animation presets.
 *
 * Mark up any element with `data-reveal="<preset>"` and it animates in when
 * it enters the viewport. Optional attributes:
 *   data-reveal-delay="0.2"      seconds
 *   data-reveal-start="top 80%"  ScrollTrigger start
 *
 * Presets
 *   fade-up | fade-down | fade-left | fade-right | fade | scale
 *       fade-left = enters from the left, fade-right = enters from the right
 *   words    staggered mask reveal of `.word` spans (see <SplitWords>)
 *   stagger  staggered fade-up of descendants marked `data-reveal-item`
 *   image    clip-path wipe; a descendant `data-reveal-img` settles from 1.25×
 *            (data-reveal-dir="up|left|right", default up)
 *   line     horizontal rule draws from the left
 *
 * Scrubbed effects
 *   data-parallax="10"   yPercent range (±10) while the parent section scrolls
 *   data-count-to="70"   counts up from 0 when visible (number only)
 *
 * Only transform, opacity and clip-path are animated (GPU-friendly).
 */

const START = "top 86%";
const EASE = "expo.out";

type Opts = { delay: number; start: string };

const offsets: Record<string, gsap.TweenVars> = {
  "fade-up": { y: 56 },
  "fade-down": { y: -56 },
  "fade-left": { x: -72 },
  "fade-right": { x: 72 },
  fade: {},
  scale: { scale: 0.9 },
};

const clipFrom: Record<string, string> = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

function trigger(el: Element, start: string): ScrollTrigger.Vars {
  return { trigger: el, start, once: true };
}

function reveal(el: HTMLElement, preset: string, { delay, start }: Opts) {
  if (preset in offsets) {
    gsap.fromTo(
      el,
      { ...offsets[preset], opacity: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 1.15, delay, ease: EASE, scrollTrigger: trigger(el, start) },
    );
    return;
  }

  switch (preset) {
    case "words": {
      const words = el.querySelectorAll(".word");
      gsap.fromTo(
        words,
        // y: 0 overrides the px offset GSAP would otherwise parse from the CSS pre-hide transform.
        { yPercent: 112, y: 0 },
        { yPercent: 0, y: 0, duration: 1.1, delay, ease: EASE, stagger: 0.05, scrollTrigger: trigger(el, start) },
      );
      break;
    }
    case "stagger": {
      const items = el.querySelectorAll("[data-reveal-item]");
      gsap.fromTo(
        items,
        { y: 48, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, delay, ease: EASE, stagger: 0.09, scrollTrigger: trigger(el, start) },
      );
      break;
    }
    case "image": {
      const dir = el.dataset.revealDir ?? "up";
      const img = el.querySelector("[data-reveal-img]");
      const tl = gsap.timeline({ delay, scrollTrigger: trigger(el, start) });
      tl.fromTo(el, { clipPath: clipFrom[dir] ?? clipFrom.up }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
      if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2, ease: EASE }, 0);
      break;
    }
    case "line": {
      gsap.fromTo(
        el,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.4, delay, ease: "expo.inOut", scrollTrigger: trigger(el, start) },
      );
      break;
    }
  }
}

function parallax(el: HTMLElement) {
  const amount = parseFloat(el.dataset.parallax ?? "10");
  const scope = el.closest("section") ?? el.parentElement ?? el;
  gsap.fromTo(
    el,
    { yPercent: -amount },
    {
      yPercent: amount,
      ease: "none",
      scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}

function counter(el: HTMLElement, start: string) {
  const end = parseFloat(el.dataset.countTo ?? "0");
  if (!Number.isFinite(end)) return;
  const state = { value: 0 };
  el.textContent = "0";
  gsap.to(state, {
    value: end,
    duration: 1.8,
    ease: "power3.out",
    scrollTrigger: trigger(el, start),
    onUpdate: () => {
      el.textContent = Math.round(state.value).toString();
    },
  });
}

/** Initialise every declarative animation inside `root`. Returns the GSAP context (call `.revert()` to clean up). */
export function initMotion(root: HTMLElement): gsap.Context {
  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      reveal(el, el.dataset.reveal ?? "fade-up", {
        delay: parseFloat(el.dataset.revealDelay ?? "0") || 0,
        start: el.dataset.revealStart ?? START,
      });
    });
    root.querySelectorAll<HTMLElement>("[data-parallax]").forEach(parallax);
    root.querySelectorAll<HTMLElement>("[data-count-to]").forEach((el) => counter(el, el.dataset.revealStart ?? "top 90%"));
  }, root);

  // Re-measure once fonts and late images have settled.
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh).catch(() => {});
  if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });

  return ctx;
}
