"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { heroSlides } from "@/data/content";
import { company } from "@/data/company";
import { gsap, ScrollTrigger, motionEnabled } from "@/lib/motion/gsap";
import { onIntro } from "@/lib/motion/intro";
import { scrollToHref } from "@/lib/navigation";
import { cn } from "@/lib/cn";
import { productToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Peaks } from "@/components/ui/Peaks";
import { useProductDialog } from "@/components/products/ProductDialog";

const SLIDE_SECONDS = 6.5;
/** Slanted wipe that mirrors the slope of the AA peaks. */
const WIPE_FROM = "polygon(118% 0%, 140% 0%, 140% 100%, 100% 100%)";
const WIPE_TO = "polygon(-22% 0%, 140% 0%, 140% 100%, -40% 100%)";

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [introDone, setIntroDone] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef<gsap.core.Tween | null>(null);
  const previous = useRef(0);
  const visibleRef = useRef(true);
  const { openProduct } = useProductDialog();

  const goTo = useCallback((index: number) => {
    setActive((index + heroSlides.length) % heroSlides.length);
  }, []);

  /* Intro timeline ------------------------------------------------- */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!motionEnabled()) {
      setIntroDone(true);
      return;
    }

    let played = false;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, onComplete: () => setIntroDone(true) });
      tl.to("[data-hero-frame]", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" }, 0)
        .fromTo("[data-hero-frame] [data-slide-img]", { scale: 1.28 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0.1)
        .fromTo("[data-peaks='draw'] path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.8, ease: "power2.inOut", stagger: 0.08 }, 0)
        .fromTo("[data-hero-line]", { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 1.3, ease: "expo.out", stagger: 0.12 }, 0.45)
        .fromTo("[data-hero]", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.09 }, 0.7);

      const play = () => {
        if (played) return;
        played = true;
        tl.play();
      };
      const off = onIntro(play);
      const failsafe = window.setTimeout(play, 3200);

      // Scroll-out: copy drifts up, photo drifts down (subtle parallax).
      gsap.to(textRef.current, {
        yPercent: -10,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(stageRef.current, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      // Pause autoplay when the hero is off-screen.
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom top",
        onToggle: (self) => {
          visibleRef.current = self.isActive;
          if (self.isActive) progressRef.current?.resume();
          else progressRef.current?.pause();
        },
      });

      return () => {
        off();
        window.clearTimeout(failsafe);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  /* Slide transition ----------------------------------------------- */
  useEffect(() => {
    const prev = previous.current;
    previous.current = active;
    if (prev === active) return;
    const incoming = slideRefs.current[active];
    const outgoing = slideRefs.current[prev];
    if (!incoming || !outgoing) return;

    slideRefs.current.forEach((el, i) => {
      if (el && i !== active && i !== prev) gsap.set(el, { autoAlpha: 0, zIndex: 0 });
    });

    if (!motionEnabled()) {
      gsap.set(outgoing, { autoAlpha: 0, zIndex: 0 });
      gsap.set(incoming, { autoAlpha: 1, zIndex: 2, clipPath: "none" });
      return;
    }

    gsap.set(outgoing, { zIndex: 1 });
    gsap.set(incoming, { autoAlpha: 1, zIndex: 2 });
    const tl = gsap.timeline({ onComplete: () => void gsap.set(outgoing, { autoAlpha: 0, zIndex: 0 }) });
    tl.fromTo(incoming, { clipPath: WIPE_FROM }, { clipPath: WIPE_TO, duration: 1.25, ease: "expo.inOut" }, 0)
      .fromTo(incoming.querySelector("[data-slide-img]"), { scale: 1.2, xPercent: 4 }, { scale: 1, xPercent: 0, duration: 1.9, ease: "expo.out" }, 0.1)
      .to(outgoing.querySelector("[data-slide-img]"), { scale: 1.08, xPercent: -4, duration: 1.25, ease: "expo.inOut" }, 0);
    return () => {
      tl.progress(1).kill();
    };
  }, [active]);

  /* Autoplay progress ---------------------------------------------- */
  useEffect(() => {
    barRefs.current.forEach((bar) => bar && gsap.set(bar, { scaleX: 0 }));
    const bar = barRefs.current[active];
    if (!bar || !introDone) return;

    if (!motionEnabled() || !playing) {
      gsap.set(bar, { scaleX: 1 });
      return;
    }

    progressRef.current = gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: SLIDE_SECONDS, ease: "none", onComplete: () => goTo(active + 1) },
    );
    if (!visibleRef.current) progressRef.current.pause();
    return () => {
      progressRef.current?.kill();
      progressRef.current = null;
    };
  }, [active, playing, introDone, goTo]);

  const slide = heroSlides[active];

  return (
    <section
      id="top"
      ref={rootRef}
      data-nav-section="top"
      aria-label={`${company.name} — introduction`}
      className="relative isolate overflow-hidden bg-studio"
    >
      {/* Backdrop: studio light + brand peaks line drawing */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_72%_32%,#fbfbfc_0%,#eef0f4_42%,#e1e5eb_100%)]" />
        <div className="glow tone-azure right-[-14%] top-[-22%] size-[52rem] animate-drift opacity-[0.36] will-change-transform" />
        <div className="glow tone-gold bottom-[-30%] left-[-16%] size-[46rem] animate-drift-slow opacity-[0.4] will-change-transform" />
        <div className="glow tone-crimson left-[26%] top-[18%] size-[30rem] animate-drift opacity-[0.1] will-change-transform" />
        <Peaks draw className="absolute -left-[12%] bottom-[-6%] w-[92%] max-w-[78rem] text-navy-900/[0.075]" strokeWidth={1.4} />
        <div className="absolute inset-x-0 bottom-0 h-px bg-navy-900/10" />
      </div>

      <div className="shell grid min-h-[100svh] grid-cols-1 pb-10 pt-28 lg:grid-cols-12 lg:gap-x-10 lg:pb-14 lg:pt-32">
        {/* Copy */}
        <div ref={textRef} className="relative z-10 flex flex-col justify-center lg:col-span-5 lg:py-6">
          <div data-hero>
            <Eyebrow>
              {company.tagline} · {company.location.city}, {company.location.country}
            </Eyebrow>
          </div>

          <h1 className="mt-6 font-display text-display-xl text-navy-900">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                Power in
              </span>
            </span>
            <span className="-mt-[0.08em] block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                every part<span className="text-crimson-600">.</span>
              </span>
            </span>
          </h1>

          <p data-hero className="mt-7 max-w-[31rem] text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
            From brake shoes and air filters to levers, control cables, flasher relays and wheel spokes,{" "}
            {company.mark} makes motorcycle spare parts built from quality materials for a precise fit and a long working life.
          </p>

          <div data-hero className="mt-9 flex flex-wrap gap-3">
            <a
              href="/#products"
              className="btn btn-primary"
              onClick={(e) => scrollToHref("/#products") && e.preventDefault()}
            >
              <span>Explore Our Products</span>
              <Icon name="arrowRight" className="btn-icon" />
            </a>
            <a href="/#about" className="btn btn-outline" onClick={(e) => scrollToHref("/#about") && e.preventDefault()}>
              <span>Discover {company.name}</span>
            </a>
          </div>

          {/* Slide rail */}
          <div data-hero className="mt-12 flex items-end gap-4 lg:mt-16" role="group" aria-label="Featured product lines">
            <ol className="grid flex-1 grid-cols-3 gap-3 sm:gap-4">
              {heroSlides.map((s, i) => (
                <li key={s.slug} className={productToneClass(s.slug)}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${s.product}`}
                    aria-current={i === active ? "true" : undefined}
                    className="group block w-full pt-1 text-left"
                  >
                    <span className="relative block h-[2px] overflow-hidden bg-navy-900/15">
                      <span
                        ref={(el) => {
                          barRefs.current[i] = el;
                        }}
                        className="absolute inset-0 origin-left scale-x-0 bg-(--tone)"
                      />
                    </span>
                    <span
                      className={cn(
                        "mt-3 flex items-baseline gap-2 text-[0.8125rem] transition-colors duration-300",
                        i === active ? "text-navy-900" : "text-ink-faint group-hover:text-navy-900",
                      )}
                    >
                      <span className={cn("font-mono text-[0.6875rem]", i === active && "text-(--tone-strong)")}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="truncate font-medium">{s.product}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="mb-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-navy-900 ring-1 ring-navy-900/20 transition hover:bg-navy-900 hover:text-white"
            >
              <Icon name={playing ? "pause" : "play"} className="text-sm" strokeWidth={2.4} />
            </button>
          </div>
        </div>

        {/* Product stage */}
        <div
          ref={stageRef}
          className="relative mt-12 lg:col-span-7 lg:mt-0 lg:-mr-[var(--bleed)]"
          aria-roledescription="carousel"
          aria-label="AAM POWER product photography"
        >
          <div className="relative h-[clamp(19rem,72vw,34rem)] chamfer-tl [--cut-x:2.25rem] [--cut-y:3.9rem] sm:[--cut-x:3.25rem] sm:[--cut-y:5.6rem] lg:h-full lg:min-h-[34rem]">
            <div data-hero-frame className="absolute inset-0 bg-[#e4e6ea]">
              {heroSlides.map((s, i) => (
                <div
                  key={s.slug}
                  ref={(el) => {
                    slideRefs.current[i] = el;
                  }}
                  className="absolute inset-0 overflow-hidden"
                  style={i === 0 ? { zIndex: 2 } : { visibility: "hidden", opacity: 0 }}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${heroSlides.length}: ${s.product}`}
                  aria-hidden={i !== active}
                >
                  <div data-slide-img className="absolute inset-0 will-change-transform">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 62vw, 100vw"
                      placeholder="blur"
                      preload={i === 0}
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : "low"}
                      className="object-cover"
                      style={{ objectPosition: s.focus }}
                    />
                  </div>
                </div>
              ))}
              <div className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgb(0_11_36/0)_55%,rgb(0_11_36/0.28)_100%)]" />
            </div>
          </div>

          {/* Product label plate */}
          <div
            data-hero
            className="absolute bottom-4 left-4 z-10 w-[min(19.5rem,calc(100%-2rem))] overflow-hidden bg-white/95 p-5 shadow-[0_24px_50px_-24px_rgb(0_25_73/0.45)] backdrop-blur chamfer-br [--cut-x:1.1rem] [--cut-y:1.9rem] sm:bottom-7 sm:left-7 sm:p-6 lg:-left-8 lg:bottom-12"
          >
            <span aria-hidden="true" className={cn(productToneClass(slide.slug), "absolute inset-x-0 top-0 h-[3px] bg-(--tone) transition-colors duration-500")} />
            <div key={active} className={cn(productToneClass(slide.slug), "swap-in")}>
              <p className="flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-faint">
                <span>Featured line</span>
                <span>
                  {String(active + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
                </span>
              </p>
              <p className="mt-2 font-display text-2xl leading-tight text-navy-900">{slide.product}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                {slide.callouts.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 bg-(--tone)" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openProduct(slide.slug)}
                aria-haspopup="dialog"
                className="link-line mt-4 inline-flex items-center gap-2 pb-0.5 text-sm font-semibold text-(--tone-strong)"
              >
                Explore details <Icon name="arrowRight" />
              </button>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
