"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/cn";

/** Product photo viewer with thumbnails (official AAM POWER photography). */
export function ProductGallery({ name, images }: { name: string; images: ProductImage[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="tone-well relative aspect-[4/3] overflow-hidden rounded-lg border border-light-outline-variant">
        <Image
          key={index}
          src={current.src}
          alt={current.alt}
          fill
          preload={index === 0}
          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
          quality={current.cutout ? 85 : 80}
          placeholder={current.cutout ? "empty" : "blur"}
          className={cn("animate-surface-enter", current.cutout ? "object-contain p-gutter-xl" : "object-cover")}
        />
      </div>
      <div className="flex gap-gutter-sm overflow-x-auto pb-1" role="group" aria-label={`${name} photos`}>
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1} of ${images.length}`}
            aria-pressed={i === index}
            className={cn(
              "relative size-20 shrink-0 overflow-hidden rounded border bg-light-surface-container-lowest transition-colors duration-120 ease-state-change",
              i === index ? "border-light-primary ring-2 ring-light-primary/20" : "border-light-outline-variant hover:border-light-primary",
            )}
          >
            <Image src={img.src} alt="" fill sizes="80px" className={img.cutout ? "object-contain p-1.5" : "object-cover"} />
          </button>
        ))}
      </div>
    </div>
  );
}
