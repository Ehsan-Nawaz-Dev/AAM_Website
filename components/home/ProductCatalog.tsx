"use client";

import { useId, useMemo, useState } from "react";
import { catalog } from "@/data/products";
import { popularFilters, topSelling } from "@/data/content";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductMarquee } from "@/components/products/ProductMarquee";

type View = "top" | "all";

const normalise = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();

/**
 * "Quick Part Search & Categories" + "Top Selling Products" sections of the
 * design. Top sellers move in a continuous strip of cards; search and the
 * Popular pills filter the AAM POWER catalog in place, and "View Full
 * Catalog" shows every part in a grid.
 */
export function ProductCatalog() {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [view, setView] = useState<View>("top");
  const [paused, setPaused] = useState(false);

  const searching = query.trim() !== "" || tag !== null;
  const moving = !searching && view === "top";

  const items = useMemo(() => {
    if (searching) {
      const words = normalise(query).split(" ").filter(Boolean);
      return catalog.filter((item) => {
        if (tag && !item.tags.includes(tag)) return false;
        const haystack = normalise([item.name, item.category, item.chip ?? "", item.summary, ...item.tags].join(" "));
        return words.every((w) => haystack.includes(w));
      });
    }
    if (view === "all") return catalog;
    return topSelling.map((slug) => catalog.find((c) => c.slug === slug)).filter((c) => c !== undefined);
  }, [query, tag, searching, view]);

  const activeFilter = popularFilters.find((f) => f.tag === tag);
  const heading = searching ? "Search Results" : view === "all" ? "Full Catalog" : "Top Selling Products";
  const subheading = searching
    ? `${items.length} ${items.length === 1 ? "part" : "parts"}${activeFilter ? ` in ${activeFilter.label}` : ""}${query.trim() ? ` matching “${query.trim()}”` : ""}.`
    : view === "all"
      ? `All ${catalog.length} AAM POWER spare parts.`
      : "Quality spare parts from the AAM POWER range.";

  const clear = () => {
    setQuery("");
    setTag(null);
  };

  return (
    <>
      {/* Quick Part Search & Categories */}
      <section className="page-container py-gutter-xl" aria-label="Quick part search" data-reveal>
        <div className="flex flex-col justify-between gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg lg:flex-row lg:items-center">
          <form
            role="search"
            className="max-w-xl flex-1"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("products")?.scrollIntoView({ block: "start" });
            }}
          >
            <label htmlFor={searchId} className="sr-only">
              Search spare parts
            </label>
            <div className="relative flex items-center">
              <Icon name="search" className="pointer-events-none absolute left-3 text-[20px] text-light-on-surface-variant" />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search spare parts by name or category (e.g. Brake Shoe, Spark Plug)..."
                aria-controls="products-grid"
                className="min-h-[44px] w-full rounded border border-light-outline-variant bg-light-surface-container-lowest py-gutter-sm pl-10 pr-10 font-body text-body-md text-light-on-surface outline-none placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 inline-flex size-7 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container"
                >
                  <Icon name="close" className="text-[16px]" />
                </button>
              ) : null}
            </div>
          </form>
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Popular categories">
            <span className="mr-1 font-label text-label-sm text-light-on-surface-variant">Popular:</span>
            {popularFilters.map((f) => {
              const pressed = tag === f.tag;
              return (
                <button
                  key={f.tag}
                  type="button"
                  aria-pressed={pressed}
                  aria-controls="products-grid"
                  onClick={() => setTag(pressed ? null : f.tag)}
                  className={cn(
                    "rounded-full border px-gutter-md py-gutter-xs font-label text-label-sm transition-colors duration-120 ease-state-change",
                    pressed
                      ? "border-light-primary bg-light-primary text-light-on-primary"
                      : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary",
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="page-container py-gutter-xl" aria-labelledby="products-title">
        <div className="mb-gutter-lg flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end" data-reveal>
          <div>
            <h2 id="products-title" className="font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
              {heading}
            </h2>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant" aria-live="polite">
              {subheading}
            </p>
          </div>
          {searching ? (
            <button type="button" onClick={clear} className="inline-flex items-center gap-gutter-xs self-start font-label text-label-lg text-light-primary hover:underline sm:self-auto">
              <Icon name="close" className="text-[18px]" />
              <span>Clear Search</span>
            </button>
          ) : (
            <div className="flex items-center gap-gutter-md self-start sm:self-auto">
              {moving ? (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play moving products" : "Pause moving products"}
                  aria-controls="products-grid"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-light-primary ring-1 ring-light-primary/20 transition-colors duration-120 ease-state-change hover:bg-light-primary hover:text-light-on-primary motion-reduce:hidden"
                >
                  <Icon name={paused ? "play" : "pause"} className="text-sm" strokeWidth={2.4} />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setView((v) => (v === "all" ? "top" : "all"))}
                aria-controls="products-grid"
                aria-expanded={view === "all"}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
              >
                <span>{view === "all" ? "Show Top Selling" : "View Full Catalog"}</span>
                <Icon name="arrowForward" className="text-[18px]" />
              </button>
            </div>
          )}
        </div>

        <div id="products-grid" data-reveal>
          {moving ? (
            <ProductMarquee items={items} paused={paused} label="Top selling products" />
          ) : items.length > 0 ? (
            <div key={`${view}-${tag ?? ""}-${searching ? "search" : ""}`} className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item, i) => (
                <ProductCard key={item.id} item={item} index={i} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg sm:flex-row sm:items-center sm:justify-between">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No parts match your search. Ask us about the part you need and we will help you find it.
              </p>
              <a
                href={whatsappLink(productInquiryMessage(query.trim() || undefined))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-gutter-xs rounded bg-light-primary px-gutter-lg font-label text-label-lg text-light-on-primary transition-colors duration-120 ease-state-change hover:bg-light-primary-container"
              >
                <Icon name="whatsapp" className="text-[16px]" />
                Ask on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
