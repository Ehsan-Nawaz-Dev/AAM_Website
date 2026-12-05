import Image from "next/image";
import type { Product } from "@/data/products";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { productToneClass } from "@/lib/tones";
import { ExploreButton } from "./ProductDialog";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article
      data-reveal-item
      className={cn(
        productToneClass(product.slug),
        "group relative flex flex-col overflow-hidden rounded-md bg-white ring-1 ring-navy-900/[0.07] transition-[transform,box-shadow] duration-700 ease-expo hover:-translate-y-2 hover:shadow-[0_40px_70px_-40px_rgb(0_25_73/0.45)] focus-within:ring-2 focus-within:ring-(--tone-strong)",
      )}
    >
      <div className="studio-backdrop relative aspect-[5/4] overflow-hidden">
        <span className="absolute left-5 top-5 z-[1] font-mono text-xs text-(--tone-strong)">{String(index + 1).padStart(2, "0")}</span>
        <span className="absolute right-5 top-5 z-[1] inline-flex items-center gap-1.5 rounded-sm bg-white/90 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-navy-900">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-(--tone)" />
          {product.category}
        </span>
        {/* Floor shadow */}
        <span aria-hidden="true" className="absolute bottom-[9%] left-1/2 h-[9%] w-[62%] -translate-x-1/2 rounded-[50%] bg-navy-950/20 blur-xl transition-transform duration-700 ease-expo group-hover:scale-x-90" />
        <Image
          src={product.card.src}
          alt={product.card.alt}
          fill
          quality={85}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-contain p-10 transition-transform duration-[900ms] ease-expo will-change-transform group-hover:-translate-y-1.5 group-hover:scale-[1.07] sm:p-12"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-(--tone) transition-transform duration-700 ease-expo group-hover:scale-x-100" />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-[1.6rem] leading-tight text-navy-900">{product.name}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{product.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${product.name} highlights`}>
          {product.highlights.map((h) => (
            <li key={h} className="rounded-sm bg-(--tone-soft) px-2.5 py-1.5 text-xs font-medium text-(--tone-strong)">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <ExploreButton
            slug={product.slug}
            stretched
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 outline-none transition-colors group-hover:text-(--tone-strong)"
          >
            <span className="link-line pb-0.5">Explore Details</span>
            <span className="inline-flex size-8 items-center justify-center rounded-full ring-1 ring-current transition-transform duration-500 ease-expo group-hover:translate-x-1">
              <Icon name="arrowRight" />
            </span>
            <span className="sr-only">about {product.name}</span>
          </ExploreButton>
        </div>
      </div>
    </article>
  );
}
