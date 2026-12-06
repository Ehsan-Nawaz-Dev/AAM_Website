"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/data/images";
import { navItems } from "@/data/content";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

const linkBase = "inline-flex items-center rounded px-gutter-sm py-gutter-sm font-label text-label-lg whitespace-nowrap";
const linkIdle = "text-light-on-surface-variant transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low hover:text-light-primary";
const linkActive = "bg-light-surface-container-low text-light-primary";

/** True when `href` is the current page; in-page links ("/#contact") never are. */
function isCurrent(href: string, pathname: string): boolean {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Shared site header (design: aam_power_home → "Shared Site Header"). */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="page-container flex h-16 items-center justify-between gap-gutter-md">
        <Link href="/" className="flex shrink-0 items-center gap-gutter-sm" aria-label={`${company.name} — Home`}>
          <Image src={brand.logo} alt="" preload sizes="72px" className="h-10 w-auto object-contain" />
          <span className="hidden border-l border-light-outline-variant pl-gutter-sm font-label text-label-sm text-light-secondary sm:inline-block">
            {company.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-gutter-xs lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const current = isCurrent(item.href, pathname);
            return (
              <Link key={item.label} href={item.href} prefetch={item.prefetch} aria-current={current ? "page" : undefined} className={cn(linkBase, current ? linkActive : linkIdle)}>
                {item.label}
              </Link>
            );
          })}
        </nav>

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
        className="border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md lg:hidden"
      >
        <nav className="flex flex-col gap-gutter-xs" aria-label="Mobile Navigation">
          {navItems.map((item) => {
            const current = isCurrent(item.href, pathname);
            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch={item.prefetch}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "rounded px-gutter-md py-gutter-sm font-label text-label-lg",
                  current ? linkActive : "text-light-on-surface-variant hover:bg-light-surface-container-low",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
