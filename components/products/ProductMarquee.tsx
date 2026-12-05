"use client";

import type { CSSProperties } from "react";
import type { CatalogItem } from "@/data/products";
import { ProductCard } from "./ProductCard";

/** Cards in one loop copy: the set repeats until it is at least this long, so the strip never shows a gap. */
const MIN_PER_COPY = 8;
/** Seconds for the strip to travel one card width. */
const SECONDS_PER_CARD = 7;

const cardWidth = "w-[17rem] shrink-0 sm:w-72";

/**
 * Continuously moving row of product cards. The products are listed once for
 * assistive technology; the repeats that make the loop seamless are hidden
 * and inert. Pauses on hover, on keyboard focus and with `paused`; with
 * reduced motion it becomes a still, swipeable row (see `.marquee` in
 * globals.css).
 */
export function ProductMarquee({ items, paused, label }: { items: CatalogItem[]; paused: boolean; label: string }) {
  const perCopy = items.length * Math.max(1, Math.ceil(MIN_PER_COPY / items.length));
  const repeats = Array.from({ length: perCopy * 2 - items.length }, (_, i) => items[i % items.length]);

  return (
    <div
      className="marquee -mx-gutter-md overflow-hidden px-gutter-md py-gutter-sm md:-mx-gutter-lg md:px-gutter-lg"
      data-paused={paused || undefined}
      style={{ "--marquee-duration": `${perCopy * SECONDS_PER_CARD}s` } as CSSProperties}
    >
      <div className="marquee-track flex w-max gap-gutter-lg pr-gutter-lg">
        <ul className="flex gap-gutter-lg" aria-label={label}>
          {items.map((item, i) => (
            <li key={item.id} className={cardWidth}>
              <ProductCard item={item} index={i} />
            </li>
          ))}
        </ul>
        <div className="flex gap-gutter-lg" aria-hidden="true" inert data-marquee-fill>
          {repeats.map((item, i) => (
            <div key={`${item.id}-${i}`} className={cardWidth}>
              <ProductCard item={item} index={(i + items.length) % MIN_PER_COPY} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
