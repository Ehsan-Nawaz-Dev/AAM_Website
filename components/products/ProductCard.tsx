"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CatalogItem } from "@/data/products";
import { buyOnlineLink, productInquiryMessage, whatsappLink } from "@/data/company";
import { cn } from "@/lib/cn";
import { categoryToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";

const cardButton =
  "inline-flex min-h-[40px] w-full items-center justify-center gap-gutter-xs rounded bg-light-surface-container-low font-label text-label-lg text-light-primary transition-colors duration-120 ease-state-change hover:bg-light-primary hover:text-light-on-primary";

/** Product card (design component: card-elevated). */
export function ProductCard({ item, index = 0 }: { item: CatalogItem; index?: number }) {

  return (
    <article
      className={cn(
        categoryToneClass(item.category),
        "flex h-full animate-surface-enter flex-col justify-between gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm transition-[box-shadow,border-color] duration-120 ease-state-change hover:border-(--tone) hover:shadow-md",
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` } as CSSProperties}
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="tone-well relative h-44 overflow-hidden rounded">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            quality={85}
            sizes="(min-width: 1280px) 280px, (min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
            className={item.image.cutout ? "object-contain p-gutter-md" : "object-cover"}
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-light-on-surface-variant">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--tone)" />
              {item.category}
            </span>
            {item.chip ? (
              <span className="rounded-full bg-(--tone-soft) px-gutter-sm py-0.5 font-label text-label-sm text-(--tone-ink)">{item.chip}</span>
            ) : null}
          </div>
          <h3 className="font-title text-title-md text-light-on-surface">{item.name}</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">{item.summary}</p>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        {item.slug ? (
          <Link href={`/products/${item.slug}`} className={cardButton}>
            View Details<span className="sr-only"> of {item.name}</span>
          </Link>
        ) : (
          <a href={whatsappLink(productInquiryMessage(item.name))} target="_blank" rel="noopener noreferrer" className={cardButton}>
            <Icon name="whatsapp" className="text-[16px]" />
            Inquire on WhatsApp<span className="sr-only"> about {item.name} (opens in a new tab)</span>
          </a>
        )}
        <a href={buyOnlineLink(item)} className="inline-flex items-center justify-center gap-gutter-xs py-1 font-label text-label-sm text-light-secondary hover:underline">
          <Icon name="cart" className="text-[15px]" />
          Buy Online<span className="sr-only"> {item.name} at the AAM POWER store</span>
        </a>
      </div>
    </article>
  );
}
