"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { techTopics } from "@/data/content";
import { cn } from "@/lib/cn";
import { productToneClass } from "@/lib/tones";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { Icon } from "@/components/ui/Icon";
import { useProductDialog } from "@/components/products/ProductDialog";

export function Technology() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { openProduct } = useProductDialog();
  const topic = techTopics[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = techTopics.length - 1;
    const keys: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = keys[e.key];
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="technology"
      data-nav-section="technology"
      aria-labelledby="technology-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f1f3f6_100%)] py-24 sm:py-28 lg:py-36"
    >
      {/* Ambient glow follows the selected topic's tone */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className={cn(productToneClass(topic.product.slug), "glow right-[-12%] top-[30%] size-[48rem] opacity-[0.16]")} />
        <div className="glow tone-royal -left-[16%] bottom-[-14%] size-[38rem] opacity-[0.08]" />
      </div>
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow reveal="fade-up">Technology &amp; Innovation</Eyebrow>
            <h2 id="technology-title" data-reveal="words" className="mt-6 font-display text-display text-navy-900">
              <SplitWords text="Engineering you can see in the details." />
            </h2>
          </div>
          <p data-reveal="fade-up" className="text-lg leading-relaxed text-ink-soft lg:col-span-5">
            Precision machinery, carefully chosen materials and designs that respect the original fit — explore the engineering behind
            the AAM POWER range.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Tabs */}
          <div data-reveal="fade-left" className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="Technology topics"
              aria-orientation="vertical"
              className="-mx-[var(--gutter)] flex snap-x gap-2 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {techTopics.map((t, i) => {
                const selected = i === active;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`tech-tab-${t.id}`}
                    aria-selected={selected}
                    aria-controls="tech-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={onKeyDown}
                    className={cn(
                      productToneClass(t.product.slug),
                      "group relative flex shrink-0 snap-start items-center gap-4 rounded-sm px-4 py-3 text-left transition-colors duration-300 lg:rounded-none lg:border-b lg:border-line-soft lg:px-5 lg:py-6",
                      selected ? "bg-navy-900 text-white lg:bg-white lg:text-navy-900" : "bg-white text-ink-soft ring-1 ring-navy-900/10 hover:text-navy-900 lg:bg-transparent lg:ring-0",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 hidden w-[3px] origin-top bg-(--tone) transition-transform duration-500 ease-expo lg:block",
                        selected ? "scale-y-100" : "scale-y-0",
                      )}
                    />
                    <span className={cn("font-mono text-xs", selected ? "text-(--tone-light) lg:text-(--tone-strong)" : "text-ink-faint")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="whitespace-nowrap text-[0.9375rem] font-semibold lg:font-display lg:text-[1.35rem] lg:font-normal lg:leading-tight">{t.label}</span>
                    <Icon
                      name="arrowRight"
                      className={cn(
                        "ml-auto hidden text-lg transition-[opacity,transform] duration-500 ease-expo lg:block",
                        selected ? "translate-x-0 text-(--tone-strong) opacity-100" : "-translate-x-2 opacity-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel */}
          <div
            id="tech-panel"
            role="tabpanel"
            aria-labelledby={`tech-tab-${topic.id}`}
            data-reveal="fade-up"
            className={cn(
              productToneClass(topic.product.slug),
              "relative grid overflow-hidden rounded-md bg-white shadow-[0_40px_80px_-50px_rgb(0_25_73/0.45)] ring-1 ring-navy-900/[0.06] md:grid-cols-5 lg:col-span-8",
            )}
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 z-[2] h-1 bg-(--tone) transition-colors duration-500" />
            <div className="relative aspect-[4/3] md:col-span-3 md:aspect-auto md:min-h-[30rem]">
              {techTopics.map((t, i) => (
                <div
                  key={t.id}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 overflow-hidden transition-[opacity,transform] duration-[900ms] ease-expo",
                    i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                  )}
                >
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 100vw"
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: t.focus }}
                  />
                </div>
              ))}
              <span className="absolute left-4 top-4 rounded-sm bg-white/90 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-navy-900">
                {String(active + 1).padStart(2, "0")} / {String(techTopics.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-col p-7 sm:p-9 md:col-span-2">
              <div key={topic.id} className="swap-in flex flex-1 flex-col">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-(--tone-strong)">{topic.label}</p>
                <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-navy-900">{topic.title}</h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{topic.text}</p>
                <ul className="mt-6 space-y-3">
                  {topic.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[0.9375rem] font-medium text-navy-900">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-(--tone-soft) text-(--tone-strong)">
                        <Icon name="check" className="text-xs" strokeWidth={2.6} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openProduct(topic.product.slug)}
                  aria-haspopup="dialog"
                  className="mt-8 inline-flex items-center gap-2 self-start text-sm font-semibold text-navy-900 transition-colors hover:text-(--tone-strong) md:mt-auto md:pt-8"
                >
                  <span className="link-line pb-0.5">Explore {topic.product.name}</span>
                  <Icon name="arrowRight" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
