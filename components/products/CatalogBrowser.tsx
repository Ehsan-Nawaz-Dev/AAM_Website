"use client";

import { Suspense, useEffect, useId, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { catalog } from "@/data/products";
import { catalogFilters } from "@/data/content";
import { productInquiryMessage, whatsappLink } from "@/data/company";
import { cn } from "@/lib/cn";
import { tagToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";
import { CatalogCard } from "./CatalogCard";

type Sort = "featured" | "az" | "za";

const sortOptions: { value: Sort; label: string }[] = [
  { value: "featured", label: "Sort: Featured first" },
  { value: "az", label: "Sort: Name (A–Z)" },
  { value: "za", label: "Sort: Name (Z–A)" },
];

const normalise = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();

const chipBase =
  "inline-flex min-h-9 items-center gap-gutter-xs rounded-full border px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-120 ease-state-change";

const validTag = (value: string | null) => (catalogFilters.some((f) => f.tag === value) ? value : null);

/** Mirrors ?category= into the browser's state (links from the header menu and home categories). */
function CategoryParam({ onChange }: { onChange: (tag: string | null) => void }) {
  const category = useSearchParams().get("category");
  useEffect(() => {
    onChange(validTag(category));
  }, [category, onChange]);
  return null;
}

/** Writes the active category to the URL so filtered views can be shared. */
function writeCategory(tag: string | null) {
  const url = new URL(window.location.href);
  if (tag) url.searchParams.set("category", tag);
  else url.searchParams.delete("category");
  window.history.replaceState(null, "", url);
}

/**
 * Search, sort and category filters over the AAM POWER catalog
 * (design: aam_power_view_products → "Search & Filter Bar", "Results Count"
 * and "Product Grid").
 */
export function CatalogBrowser() {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("featured");

  const items = useMemo(() => {
    const words = normalise(query).split(" ").filter(Boolean);
    const found = catalog.filter((item) => {
      if (tag && !item.tags.includes(tag)) return false;
      const haystack = normalise([item.name, item.category, item.chip ?? "", item.summary, ...item.tags].join(" "));
      return words.every((w) => haystack.includes(w));
    });
    if (sort === "featured") return found;
    const sorted = [...found].sort((a, b) => a.name.localeCompare(b.name));
    return sort === "za" ? sorted.reverse() : sorted;
  }, [query, tag, sort]);

  const filtered = query.trim() !== "" || tag !== null;
  const activeFilter = catalogFilters.find((f) => f.tag === tag);
  const count = `Showing ${items.length} spare ${items.length === 1 ? "part" : "parts"}${activeFilter ? ` in ${activeFilter.label}` : ""}${
    query.trim() ? ` matching “${query.trim()}”` : ""
  }`;

  const chooseTag = (next: string | null) => {
    setTag(next);
    writeCategory(next);
  };

  const clear = () => {
    setQuery("");
    chooseTag(null);
  };

  return (
    <>
      <Suspense fallback={null}>
        <CategoryParam onChange={setTag} />
      </Suspense>

      {/* Search & Filter Bar */}
      <section
        aria-label="Search and filter spare parts"
        className="mb-gutter-xl flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg"
        data-reveal
      >
        <div className="grid grid-cols-1 items-center gap-gutter-md md:grid-cols-12">
          <div role="search" className="relative flex items-center md:col-span-8">
            <label htmlFor={searchId} className="sr-only">
              Search spare parts
            </label>
            <Icon name="search" className="pointer-events-none absolute left-3 text-[20px] text-light-on-surface-variant" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by part name or category (e.g. Brake Shoe, Spark Plug, Engine)..."
              aria-controls="product-grid"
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
          <div className="md:col-span-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              aria-label="Sort spare parts"
              aria-controls="product-grid"
              className="min-h-[44px] w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Category filters">
          {[{ label: "All Parts", tag: null }, ...catalogFilters].map((f) => {
            const pressed = tag === f.tag;
            return (
              <button
                key={f.label}
                type="button"
                aria-pressed={pressed}
                aria-controls="product-grid"
                onClick={() => chooseTag(f.tag === null || pressed ? null : f.tag)}
                className={cn(
                  chipBase,
                  f.tag && tagToneClass(f.tag),
                  pressed
                    ? "border-transparent bg-light-primary text-light-on-primary"
                    : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-(--tone) hover:bg-(--tone-soft)",
                )}
              >
                {f.tag ? <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", pressed ? "bg-white" : "bg-(--tone)")} /> : null}
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Count */}
      <div className="mb-gutter-md flex min-h-9 items-center justify-between gap-gutter-md">
        <p className="font-label text-label-lg text-light-on-surface-variant" aria-live="polite">
          {count}
        </p>
        {filtered ? (
          <button type="button" onClick={clear} className="inline-flex shrink-0 items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline">
            <Icon name="close" className="text-[18px]" />
            Clear filters
          </button>
        ) : null}
      </div>

      {/* Product Grid */}
      <div id="product-grid">
        {items.length > 0 ? (
          <div key={`${tag ?? "all"}-${sort}`} className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <CatalogCard key={item.id} item={item} index={i} />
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
    </>
  );
}
