"use client";

import Image from "next/image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { categoryToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";
import { useProductDialog } from "./ProductDialog";

/**
 * Horizontal product highlight (design: aam_power_follow_us → "Latest
 * Highlights" cards), opening the product's spec sheet.
 */
export function FeaturedPartCard({ product }: { product: Product }) {
  const { openProduct } = useProductDialog();

  return (
    <article
      className={cn(
        categoryToneClass(product.category),
        "grid grid-cols-1 items-center overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-low sm:grid-cols-12",
      )}
    >
      <div className="tone-well relative h-44 sm:col-span-5">
        <Image
          src={product.card.src}
          alt={product.card.alt}
          fill
          sizes="(min-width: 1024px) 250px, (min-width: 640px) 40vw, 90vw"
          className="object-contain p-gutter-md"
        />
      </div>
      <div className="flex flex-col gap-gutter-xs p-gutter-lg sm:col-span-7">
        <span className="font-mono text-mono-sm uppercase text-(--tone-ink)">
          {product.category} · {product.chip}
        </span>
        <h3 className="font-title text-title-md text-light-on-surface">{product.fullName ?? product.name}</h3>
        <p className="font-body text-body-md text-light-on-surface-variant">{product.summary}</p>
        <button
          type="button"
          onClick={() => openProduct(product.slug)}
          aria-haspopup="dialog"
          className="mt-gutter-xs inline-flex items-center gap-gutter-xs self-start font-label text-label-lg text-light-primary hover:underline"
        >
          View Specs<span className="sr-only"> for {product.name}</span>
          <Icon name="arrowForward" className="text-[16px]" />
        </button>
      </div>
    </article>
  );
}
