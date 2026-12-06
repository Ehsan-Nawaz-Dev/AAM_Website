"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import type { CatalogItem } from "@/data/products";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { cn } from "@/lib/cn";
import { categoryToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";
import { useProductDialog } from "./ProductDialog";

const primaryButton =
  "inline-flex min-h-9 shrink-0 items-center gap-gutter-xs rounded bg-light-primary px-gutter-md py-gutter-xs font-label text-label-lg text-light-on-primary transition-colors duration-120 ease-state-change hover:bg-light-primary-container";

/**
 * Product card for the products page (design: aam_power_view_products →
 * "product-card"). Where the design shows SKU, bike models and pack size,
 * this card shows the part's category and photo-based chip, and offers the
 * spec sheet or a WhatsApp inquiry instead of the dealer portal.
 */
export function CatalogCard({ item, index = 0 }: { item: CatalogItem; index?: number }) {
  const { openProduct } = useProductDialog();
  const inquiry = whatsappLink(productInquiryMessage(item.name));

  return (
    <article
      className={cn(
        categoryToneClass(item.category),
        "flex h-full animate-surface-enter flex-col justify-between gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm transition-[box-shadow,border-color] duration-120 ease-state-change hover:border-(--tone) hover:shadow-md",
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` } as CSSProperties}
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="tone-well relative h-48 overflow-hidden rounded">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            quality={85}
            sizes="(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className={item.image.cutout ? "object-contain p-gutter-md" : "object-cover"}
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex min-h-5 items-center justify-between gap-gutter-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-light-on-surface-variant">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--tone)" />
              {item.category}
            </span>
            {item.chip ? (
              <span className="rounded-full bg-(--tone-soft) px-gutter-sm py-0.5 font-label text-label-sm text-(--tone-ink)">{item.chip}</span>
            ) : null}
          </div>
          <h2 className="font-title text-title-lg text-light-on-surface">{item.name}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">{item.summary}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant pt-gutter-sm">
        {item.slug ? (
          <>
            <a
              href={inquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary hover:underline"
            >
              <Icon name="whatsapp" className="text-[14px]" />
              Ask on WhatsApp<span className="sr-only"> about {item.name} (opens in a new tab)</span>
            </a>
            <button type="button" onClick={() => openProduct(item.slug!)} aria-haspopup="dialog" className={primaryButton}>
              View Specs<span className="sr-only"> for {item.name}</span>
            </button>
          </>
        ) : (
          <>
            <span className="font-label text-label-sm text-light-primary">Details on request</span>
            <a href={inquiry} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              <Icon name="whatsapp" className="text-[14px]" />
              Inquire<span className="sr-only"> about {item.name} on WhatsApp (opens in a new tab)</span>
            </a>
          </>
        )}
      </div>
    </article>
  );
}
