import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { catalogFilters } from "@/data/content";
import { cutouts, photos } from "@/data/images";
import { countByTag } from "@/data/products";
import { cn } from "@/lib/cn";
import { tagToneClass } from "@/lib/tones";
import { SectionHeading } from "./SectionHeading";

type Category = { tag: string; label: string; text: string; image: StaticImageData; alt: string; cutout?: boolean };

/** Category cards. Descriptions list the parts each category holds in the catalog. */
const categories: Category[] = [
  {
    tag: "brakes",
    label: "Brakes",
    text: "Brake shoes and clutch & brake levers",
    image: photos.showcaseBrakeShoe,
    alt: "Pair of AAM POWER brake shoes with green honeycomb-pattern lining and two return springs",
  },
  {
    tag: "engine",
    label: "Engine",
    text: "Air filters, piston kits, spark plugs, seals and more",
    image: photos.showcaseAirFilter,
    alt: "AAM POWER air filter beside its red AAM POWER air filter box",
  },
  {
    tag: "electrical",
    label: "Electrical",
    text: "Flasher relays, ignition switches and magnet plates",
    image: photos.techRelay,
    alt: "AAM POWER flasher relay beside its blue OEM Quality flasher relay box",
  },
  {
    tag: "cables",
    label: "Cables & Wires",
    text: "OEM-quality control cables for 70cc bikes",
    image: photos.techCables,
    alt: "Bundle of AAM POWER inner control cables with cable-end nipples",
  },
  {
    tag: "wheels",
    label: "Wheels",
    text: "Wheel spokes & nipples and bearings",
    image: photos.techSpokes,
    alt: "AAM POWER wheel spokes and nipples arranged on a studio backdrop",
  },
  {
    tag: "drive",
    label: "Drive",
    text: "Chain & sprocket sets and sprocket panels",
    image: cutouts.chainSprocket,
    alt: "AAM POWER drive chain with front and rear sprockets",
    cutout: true,
  },
];

const shown = new Set(categories.map((c) => c.tag));
const more = catalogFilters.filter((f) => !shown.has(f.tag));

/** "Product Categories": image cards linking to the filtered catalog. */
export function CategoryShowcase() {
  return (
    <section aria-labelledby="categories-title" className="page-container py-section">
      <SectionHeading
        id="categories-title"
        eyebrow="Product categories"
        title="Parts for Every Part of the Bike"
        description="From braking and engine parts to electrical, wheel and drive components — choose a category to see the AAM POWER parts in it."
        action={
          <Link href="/products" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline">
            View all spare parts
            <Icon name="arrowForward" className="text-[18px]" />
          </Link>
        }
      />

      <ul className="grid grid-cols-2 gap-gutter-sm sm:gap-gutter-lg lg:grid-cols-3" data-reveal-stagger>
        {categories.map((c, i) => {
          const count = countByTag(c.tag);
          return (
            <li key={c.tag} className={tagToneClass(c.tag)}>
              <Link
                href={`/products?category=${c.tag}`}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg bg-light-primary sm:aspect-[4/3]"
              >
                <span className={cn("absolute inset-0 -z-10", c.cutout && "tone-well")}>
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, 48vw"
                    quality={75}
                    placeholder={c.cutout ? "empty" : "blur"}
                    loading={i < 3 ? "eager" : "lazy"}
                    className={cn(
                      "transition-[scale] duration-700 ease-expo group-hover:scale-[1.06]",
                      c.cutout ? "object-contain p-gutter-lg pb-20 sm:p-gutter-xl sm:pb-24" : "object-cover",
                    )}
                  />
                </span>
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#000c26]/90 via-[#000c26]/35 to-transparent" />
                <span className="flex items-end justify-between gap-gutter-sm p-gutter-md sm:p-gutter-lg">
                  <span className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-white/80">
                      <span aria-hidden="true" className="size-2 rounded-full bg-(--tone)" />
                      {count} {count === 1 ? "part" : "parts"}
                    </span>
                    <span className="font-headline text-title-lg text-white sm:text-headline-md">{c.label}</span>
                    <span className="hidden font-body text-body-md text-white/80 sm:block">{c.text}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors duration-240 ease-state-change group-hover:bg-(--tone) sm:size-10"
                  >
                    <Icon name="arrowForward" className="text-[18px] transition-transform duration-240 ease-state-change group-hover:translate-x-0.5" />
                  </span>
                </span>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-(--tone) transition-transform duration-350 ease-expo group-hover:scale-x-100" />
              </Link>
            </li>
          );
        })}
      </ul>

      {more.length ? (
        <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-sm" data-reveal>
          <span className="font-label text-label-sm text-light-on-surface-variant">More categories:</span>
          {more.map((f) => (
            <Link
              key={f.tag}
              href={`/products?category=${f.tag}`}
              className={cn(
                tagToneClass(f.tag),
                "inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface transition-colors duration-120 ease-state-change hover:border-(--tone) hover:bg-(--tone-soft)",
              )}
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-(--tone)" />
              {f.label}
              <span className="text-light-on-surface-variant">{countByTag(f.tag)}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}
