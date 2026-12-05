"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { productBySlug, type Product } from "@/data/products";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { gsap, motionEnabled } from "@/lib/motion/gsap";
import { cn } from "@/lib/cn";
import { productToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";

type DialogApi = { openProduct: (slug: string) => void };

const ProductDialogContext = createContext<DialogApi | null>(null);

export function useProductDialog(): DialogApi {
  const ctx = useContext(ProductDialogContext);
  if (!ctx) throw new Error("useProductDialog must be used inside <ProductDialogProvider>");
  return ctx;
}

export function ProductDialogProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const closing = useRef(false);

  const openProduct = useCallback((next: string) => {
    if (!productBySlug[next]) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    setSlug(next);
  }, []);

  // Open + animate in once the product content has rendered.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!slug || !dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("scroll-locked");
      if (motionEnabled() && panelRef.current) {
        gsap.fromTo(panelRef.current, { y: 48, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "expo.out" });
      }
    }
  }, [slug]);

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, []);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (motionEnabled() && panelRef.current) {
      gsap.to(panelRef.current, { y: 32, opacity: 0, duration: 0.35, ease: "power2.in", onComplete: finishClose });
    } else {
      finishClose();
    }
  }, [finishClose]);

  // Native close (also fires after Esc): clean up and restore focus.
  const handleClose = useCallback(() => {
    closing.current = false;
    document.documentElement.classList.remove("scroll-locked");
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
        onCancel={(e) => {
          e.preventDefault();
          requestClose();
        }}
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) requestClose();
        }}
      >
        <div className="flex min-h-full w-full items-center justify-center p-3 sm:p-6 lg:p-10" onClick={(e) => e.target === e.currentTarget && requestClose()}>
          <div ref={panelRef} className="relative w-full max-w-6xl overflow-hidden rounded-lg bg-white shadow-2xl">
            {product ? <ProductDetail key={product.slug} product={product} onClose={requestClose} /> : null}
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
    <div className={cn(productToneClass(product.slug), "grid lg:grid-cols-[1.05fr_1fr]")}>
      {/* Gallery */}
      <div className="studio-backdrop relative flex flex-col">
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[34rem] lg:flex-1">
          <Image
            key={index}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            quality={current.cutout ? 85 : 75}
            placeholder={current.cutout ? "empty" : "blur"}
            className={cn("swap-in", current.cutout ? "object-contain p-8 sm:p-14" : "object-cover")}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto p-3 sm:p-4" role="group" aria-label={`${product.name} photos`}>
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === index}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded-sm bg-white ring-1 transition sm:size-[4.5rem]",
                i === index ? "ring-2 ring-(--tone-strong)" : "ring-navy-900/10 hover:ring-navy-900/40",
              )}
            >
              <Image src={img.src} alt="" fill sizes="72px" className={img.cutout ? "object-contain p-1.5" : "object-cover"} />
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="relative flex flex-col p-6 sm:p-10 lg:p-12">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-(--tone) lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-1" />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-navy-900 ring-1 ring-navy-900/15 transition hover:bg-navy-900 hover:text-white sm:right-6 sm:top-6"
          aria-label="Close product details"
        >
          <Icon name="close" className="text-xl" />
        </button>

        <Eyebrow>{product.category}</Eyebrow>
        <h2 id="product-dialog-title" className="mt-4 pr-12 font-display text-heading text-navy-900">
          {product.name}
        </h2>
        {product.fullName ? <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{product.fullName}</p> : null}
        <p className="mt-5 leading-relaxed text-ink-soft">{product.description}</p>

        <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-navy-900">Key features</h3>
        <ul className="mt-4 divide-y divide-line-soft border-y border-line-soft">
          {product.features.map((f, i) => (
            <li key={f.title} className="flex gap-4 py-4">
              <span className="mt-0.5 font-mono text-xs text-(--tone-strong)">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-semibold text-navy-900">{f.title}</p>
                <p className="mt-1 text-[0.94rem] leading-relaxed text-ink-soft">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {product.note ? <p className="mt-5 text-sm text-ink-faint">{product.note}</p> : null}

        <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
          <a href={whatsappLink(productInquiryMessage(product.name))} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Icon name="whatsapp" className="btn-icon" />
            <span>Send a product inquiry</span>
          </a>
          <button type="button" onClick={onClose} className="btn btn-outline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/** Button that opens the product detail dialog. */
export function ExploreButton({
  slug,
  children,
  className,
  stretched = false,
}: {
  slug: string;
  children: ReactNode;
  className?: string;
  /** Make the whole parent card clickable. */
  stretched?: boolean;
}) {
  const { openProduct } = useProductDialog();
  return (
    <button
      type="button"
      onClick={() => openProduct(slug)}
      aria-haspopup="dialog"
      className={cn(stretched && "after:absolute after:inset-0 after:z-10 after:content-['']", className)}
    >
      {children}
    </button>
  );
}
