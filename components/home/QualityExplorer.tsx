"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { buttonOutline, buttonPrimary } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { products } from "@/data/products";
import { cn } from "@/lib/cn";
import { categoryToneClass } from "@/lib/tones";
import { SectionHeading } from "./SectionHeading";

/**
 * "Product Quality & Technology": tabs over the documented product lines,
 * showing each one's features from the official descriptions.
 */
export function QualityExplorer() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const product = products[active];
  const image = product.gallery.find((g) => !g.cutout) ?? product.card;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = products.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? active === last ? 0 : active + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? active === 0 ? last : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="quality-title" className="page-container py-section">
      <SectionHeading
        id="quality-title"
        eyebrow="Product quality & technology"
        title="What Goes into Every Line"
        description="Choose a product line to see the features documented for it — the materials, the fit and the performance."
      />

      <div className={cn(categoryToneClass(product.category), "grid grid-cols-1 gap-gutter-lg lg:grid-cols-12")} data-reveal>
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="AAM POWER product lines"
          onKeyDown={onKeyDown}
          className="-mx-gutter-md flex gap-gutter-sm overflow-x-auto px-gutter-md pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {products.map((p, i) => {
            const selected = i === active;
            return (
              <button
                key={p.slug}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  categoryToneClass(p.category),
                  "group flex shrink-0 items-center gap-gutter-md rounded-lg border p-gutter-sm pr-gutter-md text-left transition-colors duration-240 ease-state-change lg:w-full",
                  selected
                    ? "border-(--tone) bg-light-surface-container-lowest shadow-md"
                    : "border-light-outline-variant bg-light-surface-container-low hover:border-(--tone) hover:bg-light-surface-container-lowest",
                )}
              >
                <span className="tone-well relative size-12 shrink-0 overflow-hidden rounded lg:size-14">
                  <Image src={p.card.src} alt="" fill sizes="56px" className="object-contain p-1" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="whitespace-nowrap font-title text-title-md text-light-on-surface">{p.name}</span>
                  <span className="hidden font-mono text-mono-sm uppercase text-light-on-surface-variant lg:block">{p.category}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "ml-auto hidden size-2 shrink-0 rounded-full bg-(--tone) transition-transform duration-240 ease-state-change lg:block",
                    selected ? "scale-100" : "scale-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          tabIndex={0}
          className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm lg:col-span-8"
        >
          <div key={product.slug} className="grid grid-cols-1 animate-surface-enter md:grid-cols-2">
            <div className="tone-well relative aspect-[4/3] md:aspect-auto md:min-h-full">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
                quality={75}
                placeholder={image.cutout ? "empty" : "blur"}
                className={image.cutout ? "object-contain p-gutter-xl" : "object-cover"}
              />
              <ul className="absolute inset-x-gutter-md bottom-gutter-md flex flex-wrap gap-gutter-xs" aria-label="Highlights">
                {product.highlights.map((h) => (
                  <li key={h} className="rounded-full bg-white/90 px-gutter-sm py-0.5 font-label text-label-sm text-(--tone-ink) shadow-sm backdrop-blur">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-gutter-md p-gutter-lg">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-light-on-surface-variant">
                  <span aria-hidden="true" className="size-2 rounded-full bg-(--tone)" />
                  {product.category}
                </span>
                <h3 className="mt-1 font-headline text-headline-md text-light-on-surface">{product.fullName ?? product.name}</h3>
              </div>
              <ul className="flex flex-col gap-gutter-sm">
                {product.features.map((f) => (
                  <li key={f.title} className="flex gap-gutter-sm">
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded bg-(--tone-soft) text-[14px] text-(--tone-ink)">
                      <Icon name="check" strokeWidth={2.6} />
                    </span>
                    <span>
                      <span className="block font-title text-title-md text-light-on-surface">{f.title}</span>
                      <span className="block font-body text-body-md text-light-on-surface-variant">{f.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-gutter-sm pt-gutter-xs">
                <Link href={`/products/${product.slug}`} className={buttonPrimary}>
                  View Details
                  <span className="sr-only"> of {product.name}</span>
                  <Icon name="arrowForward" className="text-[18px]" />
                </Link>
                <a href={whatsappLink(productInquiryMessage(product.name))} target="_blank" rel="noopener noreferrer" className={buttonOutline}>
                  <Icon name="whatsapp" className="text-[18px]" />
                  Ask on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
