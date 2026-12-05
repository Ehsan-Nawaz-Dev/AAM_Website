"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/data/images";
import { navItems } from "@/data/content";
import { company } from "@/data/company";
import { scrollToHref } from "@/lib/navigation";
import { gsap, motionEnabled } from "@/lib/motion/gsap";
import { onIntro } from "@/lib/motion/intro";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Solid background once the page scrolls.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  // Scroll-spy: the section crossing ~45% of the viewport is "active".
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-section]"));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.getAttribute("data-nav-section") ?? "top");
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Slide the active indicator under the current link.
  const moveIndicator = useCallback(() => {
    const nav = navRef.current;
    const bar = indicatorRef.current;
    if (!nav || !bar) return;
    const link = nav.querySelector<HTMLElement>(`[data-section="${active}"]`);
    if (!link) return;
    bar.style.width = `${link.offsetWidth - 24}px`;
    bar.style.transform = `translateX(${link.offsetLeft + 12}px)`;
    bar.style.opacity = "1";
  }, [active]);

  useLayoutEffect(() => {
    moveIndicator();
    window.addEventListener("resize", moveIndicator);
    document.fonts?.ready.then(moveIndicator).catch(() => {});
    return () => window.removeEventListener("resize", moveIndicator);
  }, [moveIndicator]);

  // Intro: header slides in with the hero.
  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el || !motionEnabled()) return;
    const items = el.querySelectorAll("[data-header-item]");
    gsap.set(items, { y: -24, opacity: 0 });
    const play = () => gsap.to(items, { y: 0, opacity: 1, duration: 1, stagger: 0.06, ease: "expo.out", delay: 0.35 });
    const off = onIntro(play);
    const failsafe = window.setTimeout(play, 3400);
    return () => {
      off();
      window.clearTimeout(failsafe);
      gsap.set(items, { clearProps: "all" });
    };
  }, []);

  const handleNav = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (scrollToHref(href)) {
      event.preventDefault();
      setMenuOpen(false);
    }
  };

  const solid = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      data-solid={solid}
      className={cn(
        "group/header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-expo",
        solid ? "bg-white/90 shadow-[0_1px_0_rgb(0_25_73/0.08),0_12px_32px_-18px_rgb(0_25_73/0.25)] backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className={cn("shell flex items-center justify-between gap-6 transition-[height] duration-500 ease-expo", scrolled ? "h-[4.25rem]" : "h-20 lg:h-[5.5rem]")}>
        <Link href="/" onClick={handleNav("/")} className="relative z-10 shrink-0" aria-label={`${company.name} — home`} data-header-item>
          <Image
            src={brand.logo}
            alt={company.name}
            preload
            sizes="(min-width: 1024px) 112px, 90px"
            className={cn("w-auto transition-[height] duration-500 ease-expo", scrolled ? "h-11 lg:h-[3.25rem]" : "h-14 lg:h-[4.25rem]")}
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul ref={navRef} className="relative flex items-center">
            {navItems.map((item) => (
              <li key={item.section} data-header-item>
                <a
                  href={item.href}
                  data-section={item.section}
                  onClick={handleNav(item.href)}
                  aria-current={active === item.section ? "true" : undefined}
                  className={cn(
                    "relative block px-3 py-2.5 text-[0.9375rem] font-medium transition-colors duration-300 xl:px-4",
                    active === item.section ? "text-navy-900" : "text-ink-soft hover:text-navy-900",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-0.5 left-0 h-[2px] bg-crimson-600 opacity-0 transition-[transform,width] duration-500 ease-expo"
            />
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-2 sm:gap-3">
          <a href="/#contact" onClick={handleNav("/#contact")} className="btn btn-primary btn-sm hidden sm:inline-flex" data-header-item>
            <span>Product Inquiry</span>
            <Icon name="arrowRight" className="btn-icon" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative inline-flex size-11 items-center justify-center rounded-full text-navy-900 ring-1 ring-navy-900/15 transition hover:ring-navy-900/40 lg:hidden"
            data-header-item
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={cn("absolute left-0 h-[1.75px] w-full bg-current transition-transform duration-500 ease-expo", menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-[1.75px] w-full bg-current transition-transform duration-500 ease-expo", menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0")} />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} active={active} onClose={() => setMenuOpen(false)} onNavigate={handleNav} />
    </header>
  );
}
