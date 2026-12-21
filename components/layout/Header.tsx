"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/data/images";
import { catalogFilters, navItems } from "@/data/content";
import { company, storeLink, whatsappLink } from "@/data/company";
import { countByTag, products } from "@/data/products";
import { cn } from "@/lib/cn";
import { categoryToneClass, tagToneClass } from "@/lib/tones";
import { scrollToHref } from "@/lib/navigation";
import { Icon } from "@/components/ui/Icon";

const linkBase = "inline-flex items-center rounded px-gutter-sm py-gutter-sm font-label text-label-lg whitespace-nowrap";
const linkIdle = "text-light-on-surface-variant transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low hover:text-light-primary";
const linkActive = "bg-light-surface-container-low text-light-primary";
const menuLink =
  "flex items-center gap-gutter-sm rounded px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface transition-colors duration-120 ease-state-change hover:bg-(--tone-soft) hover:text-(--tone-ink)";

/** True when `href` is the current page; in-page links ("/#dealers") never are. */
function isCurrent(href: string, pathname: string): boolean {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop "Products" menu: catalog categories and the documented product lines. */
function ProductsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  /** Set when hover opened the menu, so the click that follows keeps it open. */
  const hoverOpened = useRef(false);
  const current = isCurrent("/products", pathname);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape (focus back to the toggle) and on a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative flex items-center"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || open) return;
        hoverOpened.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hoverOpened.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <Link href="/products" aria-current={current ? "page" : undefined} className={cn(linkBase, "rounded-r-none pr-1", current ? linkActive : linkIdle)}>
        Products
      </Link>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          if (hoverOpened.current) {
            hoverOpened.current = false;
            setOpen(true);
          } else setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls="products-menu"
        aria-label="Product categories"
        className={cn(
          "inline-flex h-9 w-6 items-center justify-center rounded-r text-light-on-surface-variant transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low hover:text-light-primary",
          current && "bg-light-surface-container-low text-light-primary",
        )}
      >
        <Icon name="chevronRight" className={cn("text-[14px] transition-transform duration-240 ease-state-change", open ? "-rotate-90" : "rotate-90")} />
      </button>

      {/* pt-2 keeps the hover path from the trigger into the panel unbroken. */}
      <div id="products-menu" hidden={!open} className="absolute left-1/2 top-full z-50 w-[40rem] -translate-x-1/2 pt-2">
        <div className="origin-top animate-menu-enter overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-lg">
          <span aria-hidden="true" className="brand-stripe block h-1" />
          <div className="grid grid-cols-2 gap-gutter-lg p-gutter-lg">
            <div>
              <p className="mb-gutter-xs px-gutter-sm font-mono text-mono-sm uppercase text-light-on-surface-variant">Shop by category</p>
              <ul>
                {catalogFilters.map((f) => (
                  <li key={f.tag} className={tagToneClass(f.tag)}>
                    <Link href={`/products?category=${f.tag}`} className={menuLink}>
                      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--tone)" />
                      <span className="flex-1">{f.label}</span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">{countByTag(f.tag)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col">
              <p className="mb-gutter-xs px-gutter-sm font-mono text-mono-sm uppercase text-light-on-surface-variant">Product lines</p>
              <ul className="flex-1">
                {products.map((p) => (
                  <li key={p.slug} className={categoryToneClass(p.category)}>
                    <Link href={`/products/${p.slug}`} className={menuLink}>
                      <span className="tone-well relative size-9 shrink-0 overflow-hidden rounded">
                        <Image src={p.card.src} alt="" fill sizes="36px" className="object-contain p-0.5" />
                      </span>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/products"
                className="mt-gutter-sm inline-flex items-center justify-between gap-gutter-sm rounded bg-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-120 ease-state-change hover:bg-light-primary-container"
              >
                All spare parts
                <Icon name="arrowForward" className="text-[18px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shared site header (design: aam_power_home → "Shared Site Header"). */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [partsOpen, setPartsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close the drawer with Escape, and when the viewport reaches desktop width.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const toDealers = (e: React.MouseEvent) => {
    setOpen(false);
    if (scrollToHref("/#dealers")) e.preventDefault();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface-container-lowest/95 backdrop-blur supports-[backdrop-filter]:bg-light-surface-container-lowest/85">
      <div className="page-container flex h-16 items-center justify-between gap-gutter-md">
        <Link href="/" className="flex shrink-0 items-center gap-gutter-sm" aria-label={`${company.name} — Home`}>
          <Image src={brand.logo} alt="" preload sizes="72px" className="h-10 w-auto object-contain" />
          <span className="hidden border-l border-light-outline-variant pl-gutter-sm font-label text-label-sm text-light-secondary sm:inline-block lg:hidden xl:inline-block">
            {company.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-gutter-xs lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => {
            if (item.href === "/products") return <ProductsMenu key={item.label} pathname={pathname} />;
            const current = isCurrent(item.href, pathname);
            return (
              <Link key={item.label} href={item.href} aria-current={current ? "page" : undefined} className={cn(linkBase, current ? linkActive : linkIdle)}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-gutter-sm lg:flex">
          <a
            href={storeLink()}
            className="inline-flex min-h-10 items-center gap-gutter-xs rounded bg-light-primary px-gutter-md font-label text-label-lg text-light-on-primary transition-colors duration-120 ease-state-change hover:bg-light-primary-container"
          >
            <Icon name="cart" className="text-[18px]" />
            Shop Online
          </a>
          <Link
            href="/#dealers"
            onClick={toDealers}
            className="hidden min-h-10 items-center gap-gutter-xs rounded bg-light-secondary px-gutter-md font-label text-label-lg text-light-on-secondary transition-colors duration-120 ease-state-change hover:bg-light-secondary-container xl:inline-flex"
          >
            Become a Dealer
          </Link>
        </div>

        <div className="flex items-center gap-gutter-sm lg:hidden">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded border border-light-outline-variant text-light-on-surface transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low"
          >
            <Icon name={open ? "close" : "menu"} className="text-[22px]" />
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md lg:hidden"
      >
        <nav className="flex flex-col gap-gutter-xs" aria-label="Mobile Navigation">
          {navItems.map((item) => {
            const current = isCurrent(item.href, pathname);
            const link = (
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex-1 rounded px-gutter-md py-gutter-sm font-label text-label-lg",
                  current ? linkActive : "text-light-on-surface-variant hover:bg-light-surface-container-low",
                )}
              >
                {item.label}
              </Link>
            );
            if (item.href !== "/products") return <div key={item.label} className="flex">{link}</div>;
            return (
              <div key={item.label}>
                <div className="flex items-center gap-gutter-xs">
                  {link}
                  <button
                    type="button"
                    onClick={() => setPartsOpen((o) => !o)}
                    aria-expanded={partsOpen}
                    aria-controls="mobile-parts"
                    aria-label="Product categories"
                    className="inline-flex size-10 items-center justify-center rounded text-light-on-surface-variant hover:bg-light-surface-container-low"
                  >
                    <Icon name="chevronRight" className={cn("text-[16px] transition-transform duration-240 ease-state-change", partsOpen ? "-rotate-90" : "rotate-90")} />
                  </button>
                </div>
                <ul id="mobile-parts" hidden={!partsOpen} className="mb-gutter-xs ml-gutter-md grid grid-cols-2 gap-x-gutter-sm border-l-2 border-light-outline-variant pl-gutter-sm">
                  {catalogFilters.map((f) => (
                    <li key={f.tag} className={tagToneClass(f.tag)}>
                      <Link href={`/products?category=${f.tag}`} className="flex items-center gap-gutter-xs rounded px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface-variant hover:bg-(--tone-soft) hover:text-(--tone-ink)">
                        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--tone)" />
                        {f.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
        <div className="mt-gutter-md grid grid-cols-1 gap-gutter-sm border-t border-light-outline-variant pt-gutter-md sm:grid-cols-2">
          <a
            href={storeLink()}
            className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-light-primary px-gutter-lg font-label text-label-lg text-light-on-primary hover:bg-light-primary-container sm:col-span-2"
          >
            <Icon name="cart" className="text-[18px]" />
            Shop Online
          </a>
          <Link
            href="/#dealers"
            onClick={toDealers}
            className="inline-flex min-h-[44px] items-center justify-center rounded bg-light-secondary px-gutter-lg font-label text-label-lg text-light-on-secondary hover:bg-light-secondary-container"
          >
            Become a Dealer
          </Link>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-whatsapp px-gutter-lg font-label text-label-lg text-white hover:bg-[#116b33]"
          >
            <Icon name="whatsapp" className="text-[18px]" />
            {company.whatsapp.display}
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
