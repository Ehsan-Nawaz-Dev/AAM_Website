"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { range } from "@/data/products";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { gsap, ScrollTrigger, motionEnabled } from "@/lib/motion/gsap";
import { Icon } from "@/components/ui/Icon";
import { groupToneClass } from "@/lib/tones";
import { cn } from "@/lib/cn";

/** "View All Products": expands the wider AAM POWER range in place. */
export function CompleteRange() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const tiles = panel.querySelectorAll("[data-tile]");
    if (!motionEnabled()) {
      gsap.set(panel, { height: open ? "auto" : 0 });
      ScrollTrigger.refresh();
      return;
    }
    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() });
    if (open) {
      tl.fromTo(panel, { height: 0 }, { height: "auto", duration: 0.9, ease: "expo.inOut" }).fromTo(
        tiles,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.04, ease: "expo.out" },
        0.25,
      );
    } else {
      tl.to(tiles, { opacity: 0, duration: 0.25 }).to(panel, { height: 0, duration: 0.7, ease: "expo.inOut" }, 0.1);
    }
    return () => {
      tl.kill();
    };
  }, [open]);

  return (
    <div className="mt-14 lg:mt-16">
      <div className="flex flex-col items-center gap-4 text-center">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="complete-range"
          className="btn btn-navy"
        >
          <span>{open ? "Show Fewer Products" : "View All Products"}</span>
          <Icon name={open ? "minus" : "plus"} className="btn-icon" />
        </button>
        <p className="text-sm text-ink-faint">Engine, electrical, drive and security parts from the wider AAM POWER range.</p>
      </div>

      <div id="complete-range" ref={panelRef} className="h-0 overflow-hidden" inert={!open}>
        <div className="pt-12">
          <h3 className="sr-only">The complete AAM POWER range</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {range.map((item) => (
              <li key={item.name} data-tile className={cn(groupToneClass(item.group), "group relative flex flex-col overflow-hidden rounded-md bg-white ring-1 ring-navy-900/[0.07]")}>
                <div className="studio-backdrop relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    quality={85}
                    sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
                    className="object-contain p-6 transition-transform duration-700 ease-expo group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-(--tone-strong)">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-(--tone)" />
                    {item.group}
                  </p>
                  <p className="font-semibold leading-snug text-navy-900">{item.name}</p>
                  <a
                    href={whatsappLink(productInquiryMessage(item.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.8125rem] font-semibold text-crimson-600 after:absolute after:inset-0"
                  >
                    Inquire <Icon name="arrowUpRight" />
                    <span className="sr-only">about {item.name} on WhatsApp</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
