"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { productBySlug, type Product } from "@/data/products";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

type DialogApi = { openProduct: (slug: string) => void };

const ProductDialogContext = createContext<DialogApi | null>(null);

export function useProductDialog(): DialogApi {
  const ctx = useContext(ProductDialogContext);
  if (!ctx) throw new Error("useProductDialog must be used inside <ProductDialogProvider>");
  return ctx;
}

/** Product specs, shown in a native modal <dialog> ("View Specs"). */
export function ProductDialogProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openProduct = useCallback((next: string) => {
    if (!productBySlug[next]) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    setSlug(next);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (slug && dialog && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
  }, [slug]);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // Native close (button, backdrop or Esc): clean up and restore focus.
  const handleClose = useCallback(() => {
    document.documentElement.style.overflow = "";
    setSlug(null);
    returnFocus.current?.focus?.({ preventScroll: true });
  }, []);

  const api = useMemo(() => ({ openProduct }), [openProduct]);
  const product = slug ? productBySlug[slug] : null;

  return (
    <ProductDialogContext.Provider value={api}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="product-dialog-title"
        className="product-dialog fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 open:flex"
        onClose={handleClose}
      >
        <div
          className="flex min-h-full w-full items-center justify-center p-gutter-md md:p-gutter-xl"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="product-dialog-panel relative w-full max-w-5xl overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-xl">
            {product ? <ProductDetail key={product.slug} product={product} onClose={close} /> : null}
          </div>
        </div>
      </dialog>
    </ProductDialogContext.Provider>
  );
}

function ProductDetail({ product, onClose }: { product: Product; onClose: () => void }) {
  const images = [product.card, ...product.gallery];
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="grid lg:grid-cols-2">
      {/* Gallery */}
      <div className="flex flex-col gap-gutter-md bg-light-surface-container-low p-gutter-md md:p-gutter-lg">
        <div className="relative aspect-[4/3] overflow-hidden rounded bg-light-surface-container-lowest">
          <Image
            key={index}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            quality={current.cutout ? 85 : 75}
            placeholder={current.cutout ? "empty" : "blur"}
            className={cn("animate-surface-enter", current.cutout ? "object-contain p-gutter-lg" : "object-cover")}
          />
        </div>
        <div className="flex gap-gutter-sm overflow-x-auto" role="group" aria-label={`${product.name} photos`}>
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === index}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded border bg-light-surface-container-lowest transition-colors duration-120 ease-state-change",
                i === index ? "border-light-primary ring-2 ring-light-primary/20" : "border-light-outline-variant hover:border-light-primary",
              )}
            >
              <Image src={img.src} alt="" fill sizes="64px" className={img.cutout ? "object-contain p-1" : "object-cover"} />
            </button>
          ))}
        </div>
      </div>

      {/* Specs */}
      <div className="relative flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-gutter-md top-gutter-md inline-flex size-10 items-center justify-center rounded border border-light-outline-variant text-light-on-surface transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low"
        >
          <Icon name="close" className="text-[20px]" />
        </button>

        <div className="flex flex-col gap-gutter-xs pr-12">
          <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant">{product.category}</span>
          <h2 id="product-dialog-title" className="font-headline text-headline-md text-light-primary">
            {product.fullName ?? product.name}
          </h2>
          <span className="self-start rounded-full bg-light-surface-container px-gutter-sm py-0.5 font-label text-label-sm text-light-primary">{product.chip}</span>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant">{product.description}</p>

        <div>
          <h3 className="font-label text-label-lg text-light-on-surface">Key Features</h3>
          <ul className="mt-gutter-sm divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {product.features.map((f) => (
              <li key={f.title} className="flex gap-gutter-sm py-gutter-sm">
                <Icon name="check" className="mt-0.5 shrink-0 text-[18px] text-light-secondary" strokeWidth={2.2} />
                <div>
                  <p className="font-title text-title-md text-light-on-surface">{f.title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {product.note ? <p className="font-body text-body-md text-light-on-surface-variant">{product.note}</p> : null}

        <div className="mt-auto flex flex-wrap gap-gutter-md pt-gutter-xs">
          <a
            href={whatsappLink(productInquiryMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-120 ease-state-change hover:bg-light-primary-container"
          >
            <Icon name="whatsapp" className="text-[18px]" />
            <span>Inquire on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-sm font-label text-label-lg text-light-primary transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
