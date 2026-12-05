"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { heroSlides } from "@/data/content";
import { cn } from "@/lib/cn";
import { scrollToHref } from "@/lib/navigation";
import { SHOW_CATALOG_EVENT } from "@/lib/events";
import { Icon } from "@/components/ui/Icon";
import { useProductDialog } from "@/components/products/ProductDialog";

const AUTOPLAY_MS = 4500;

const btnPrimary =
  "inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-120 ease-state-change hover:bg-light-primary-container";
const btnSecondary =
  "inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-sm font-label text-label-lg text-light-primary transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low";

/** Animated hero product carousel (design: aam_power_home → hero carousel). */
export function HeroCarousel() {
  const { openProduct } = useProductDialog();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const total = heroSlides.length;

  const goTo = useCallback((index: number) => setCurrent((index + total) % total), [total]);

  // Autoplay: pauses on hover/focus (as in the design) and via the pause button;
  // never starts for visitors who prefer reduced motion.
  useEffect(() => {
    if (!playing || hovered || focused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => goTo(current + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [current, playing, hovered, focused, goTo]);

  return (
    <section className="page-container pb-gutter-xl pt-gutter-lg" aria-label="Featured AAM Power products">
      <div
        className="relative overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm"
        aria-roledescription="carousel"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
      >
        <div
          className="flex transition-transform duration-350 ease-carousel-slide"
          style={{ transform: `translate3d(-${current * 100}%, 0, 0)` }}
        >
          {heroSlides.map((slide, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            const active = i === current;
            return (
              <div
                key={slide.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
                aria-hidden={!active}
                inert={!active}
                className="grid w-full shrink-0 grid-cols-1 items-center bg-light-surface-container-lowest lg:grid-cols-12"
              >
                <div className="flex flex-col gap-gutter-md p-gutter-xl md:p-section lg:col-span-6">
                  <span
                    className={cn(
                      "inline-flex items-center gap-gutter-xs self-start rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm",
                      slide.badgeTone === "secondary" ? "bg-light-secondary text-light-on-secondary" : "bg-light-primary text-light-on-primary",
                    )}
                  >
                    {slide.badge}
                  </span>
                  <Heading className="text-balance font-display text-display-lg-mobile text-light-primary md:text-display-lg">{slide.title}</Heading>
                  <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">{slide.text}</p>
                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                    <a
                      href="/#products"
                      className={btnPrimary}
                      onClick={(e) => {
                        window.dispatchEvent(new Event(SHOW_CATALOG_EVENT));
                        if (scrollToHref("/#products")) e.preventDefault();
                      }}
                    >
                      <span>Browse Catalog</span>
                      <Icon name="arrowForward" className="text-[18px]" />
                    </a>
                    <button type="button" className={btnSecondary} onClick={() => openProduct(slide.slug)} aria-haspopup="dialog">
                      <Icon name="description" className="text-[18px]" />
                      <span>View Specs</span>
                    </button>
                  </div>
                </div>
                <div className="relative h-64 overflow-hidden bg-light-surface-container-low sm:h-80 lg:col-span-6 lg:h-[420px]">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
                    placeholder="blur"
                    preload={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="object-cover"
                    style={{ objectPosition: slide.focus }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel controls */}
        <div className="absolute bottom-4 left-6 right-6 flex items-center gap-gutter-md lg:left-12 lg:right-auto">
          <div className="flex items-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-sm py-gutter-xs">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous slide"
              className="inline-flex size-7 items-center justify-center rounded-full text-light-on-surface hover:bg-light-surface-container"
            >
              <Icon name="chevronLeft" className="text-[18px]" />
            </button>
            <div className="flex items-center gap-1.5 px-1">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.slug}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === current ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-[width,background-color] duration-120 ease-state-change",
                    i === current ? "w-6 bg-light-primary" : "w-2 bg-light-outline-variant hover:bg-light-outline",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next slide"
              className="inline-flex size-7 items-center justify-center rounded-full text-light-on-surface hover:bg-light-surface-container"
            >
              <Icon name="chevronRight" className="text-[18px]" />
            </button>
            <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-light-outline-variant" />
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="inline-flex size-7 items-center justify-center rounded-full text-light-on-surface hover:bg-light-surface-container"
            >
              <Icon name={playing ? "pause" : "play"} className="text-[14px]" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
