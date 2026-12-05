"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { navItems } from "@/data/content";
import { company, socialLinks, whatsappLink } from "@/data/company";
import { gsap, motionEnabled } from "@/lib/motion/gsap";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";

type Props = {
  open: boolean;
  active: string;
  onClose: () => void;
  onNavigate: (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

/** Full-screen mobile navigation, rendered in a portal below the fixed header. */
export function MobileMenu({ open, active, onClose, onNavigate }: Props) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => setMounted(true), []);

  // Show / hide with animation.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    tlRef.current?.kill();
    const items = panel.querySelectorAll("[data-menu-item]");
    const animate = motionEnabled();

    if (open) {
      setVisible(true);
      if (animate) {
        tlRef.current = gsap
          .timeline()
          .fromTo(panel, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "expo.inOut" })
          .fromTo(items, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 0.3);
      }
    } else if (visible) {
      if (animate) {
        tlRef.current = gsap
          .timeline({ onComplete: () => setVisible(false) })
          .to(items, { opacity: 0, duration: 0.2 })
          .to(panel, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, ease: "expo.inOut" }, 0.05);
      } else {
        setVisible(false);
      }
    }
  }, [open]);

  // Scroll lock, inert background, Esc to close, focus first link.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const background = Array.from(document.querySelectorAll<HTMLElement>("[data-inert-when-menu]"));
    html.classList.add("scroll-locked");
    background.forEach((el) => el.setAttribute("inert", ""));
    const first = panelRef.current?.querySelector<HTMLElement>("a");
    const focusTimer = window.setTimeout(() => first?.focus({ preventScroll: true }), 120);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && onClose();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);

    return () => {
      window.clearTimeout(focusTimer);
      html.classList.remove("scroll-locked");
      background.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!visible}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white lg:hidden"
    >
      <Peaks className="absolute -right-[35%] bottom-0 w-[150%] text-navy-900/[0.07]" />
      <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col justify-center pb-8 pt-28">
        <ul className="space-y-1">
          {navItems.map((item, i) => (
            <li key={item.section} className="overflow-hidden">
              <a
                href={item.href}
                onClick={onNavigate(item.href)}
                data-menu-item
                aria-current={active === item.section ? "true" : undefined}
                className={cn(
                  "flex items-baseline gap-4 py-2 font-display text-[clamp(2.25rem,9vw,3.5rem)] leading-[1.05] tracking-[-0.03em] transition-colors",
                  active === item.section ? "text-crimson-600" : "text-navy-900",
                )}
              >
                <span className="font-mono text-xs tracking-[0.14em] text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div data-menu-item className="shell relative grid gap-5 border-t border-line-soft py-8 sm:grid-cols-2">
        <div className="space-y-2 text-sm text-ink-soft">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-navy-900">
            <Icon name="whatsapp" className="text-lg text-[#1faa53]" /> {company.whatsapp.display}
          </a>
          <p className="flex items-start gap-2">
            <Icon name="mapPin" className="mt-0.5 shrink-0 text-lg text-crimson-600" /> {company.location.address}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:justify-end">
          {socialLinks
            .filter((s) => s.id !== "whatsapp")
            .map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${company.name} on ${s.name}`}
                className="inline-flex size-11 items-center justify-center rounded-full text-navy-900 ring-1 ring-navy-900/15"
              >
                <Icon name={s.id} className="text-lg" />
              </a>
            ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
