import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";
import { photos } from "@/data/images";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./SectionHeading";

/**
 * Close-up product photography. There is no factory photography, so the
 * section shows the parts themselves and states only what the official
 * product descriptions document about their materials and making.
 */
const shots: { image: StaticImageData; alt: string; caption: string; className: string }[] = [
  {
    image: photos.techBrakeLining,
    alt: "Close-up of the friction lining on a pair of AAM POWER brake shoes",
    caption: "Brake shoe lining",
    className: "col-span-2 aspect-[16/10] sm:col-span-1 sm:row-span-2 sm:aspect-auto",
  },
  {
    image: photos.techSpokes,
    alt: "AAM POWER wheel spokes and nipples arranged on a studio backdrop",
    caption: "Wheel spokes & nipples",
    className: "aspect-square",
  },
  {
    image: photos.techAirFilter,
    alt: "Top view of an AAM POWER air filter showing its moulded cap",
    caption: "Air filter cap",
    className: "aspect-square",
  },
];

/** Documented materials and processes, each attributed to its product line. */
const facts: { title: string; text: string; product: string; slug: string }[] = [
  {
    title: "Imported raw material",
    text: "Brake shoe material is sourced from reputable suppliers known for their quality standards, so it meets specific specifications and requirements.",
    product: "Brake Shoe",
    slug: "brake-shoe",
  },
  {
    title: "Advanced machinery",
    text: "Wheel spokes and nipples are manufactured with advanced machinery and techniques for precision, and finished with a polished surface.",
    product: "Wheel Spokes & Nipples",
    slug: "wheel-spokes",
  },
  {
    title: "Virgin plastic caps",
    text: "Air filter caps are made from virgin plastic material for a perfect fit in 70cc models.",
    product: "Air Filter",
    slug: "air-filter",
  },
  {
    title: "OEM-quality replacement",
    text: "Control cables are designed as a direct, seamless replacement for the original cables, built for regular use and varying weather.",
    product: "Control Cables",
    slug: "control-cables",
  },
];

/** "Manufacturing Excellence": macro photography and documented build quality. */
export function Manufacturing() {
  return (
    <section aria-labelledby="manufacturing-title" className="relative isolate overflow-hidden bg-light-primary py-section text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow tone-azure -right-40 -top-40 size-[36rem] opacity-30" />
        <div className="glow tone-crimson -bottom-48 -left-32 size-[32rem] opacity-20" />
        <Peaks className="absolute -bottom-10 right-[-10%] w-[80%] text-white/[0.05]" strokeWidth={1.4} />
      </div>

      <div className="page-container">
        <SectionHeading
          id="manufacturing-title"
          dark
          eyebrow="Manufacturing excellence"
          title="Quality Starts with the Material"
          description="What goes into a part decides how long it lasts. These are the materials and methods documented for AAM POWER's product lines."
        />

        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
          {/* Macro mosaic */}
          <div className="grid grid-cols-2 gap-gutter-sm sm:gap-gutter-md lg:col-span-6">
            {shots.map((s) => (
              <figure key={s.caption} className={cn("group relative overflow-hidden rounded-lg bg-white/5", s.className)} data-reveal="clip">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                  quality={75}
                  placeholder="blur"
                  className="object-cover transition-[scale] duration-700 ease-expo group-hover:scale-[1.05]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-gutter-md pb-gutter-sm pt-gutter-xl font-mono text-mono-sm uppercase text-white/90">
                  {s.caption}
                </figcaption>
              </figure>
            ))}
            <figure className="group relative col-span-2 aspect-[2/1] overflow-hidden rounded-lg bg-white/5" data-reveal="clip">
              <Image
                src={photos.techCables}
                alt="Bundle of AAM POWER inner control cables with cable-end nipples"
                fill
                sizes="(min-width: 1024px) 600px, 90vw"
                quality={75}
                placeholder="blur"
                className="parallax object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-gutter-md pb-gutter-sm pt-gutter-xl font-mono text-mono-sm uppercase text-white/90">
                Control cables
              </figcaption>
            </figure>
          </div>

          {/* Documented facts */}
          <ol className="flex flex-col lg:col-span-6" data-reveal-stagger>
            {facts.map((f, i) => (
              <li key={f.title} className="group grid grid-cols-[auto_1fr] gap-x-gutter-lg border-t border-white/15 py-gutter-lg last:border-b">
                <span className="w-10 font-display text-headline-md tabular-nums text-gold-300 transition-colors duration-240 ease-state-change group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-title text-title-lg text-white">{f.title}</h3>
                  <p className="mt-gutter-xs font-body text-body-md text-white/75">{f.text}</p>
                  <Link
                    href={`/products/${f.slug}`}
                    className="mt-gutter-sm inline-flex items-center gap-gutter-xs font-mono text-mono-sm uppercase text-azure-300 hover:text-white hover:underline"
                  >
                    {f.product}
                    <Icon name="arrowForward" className="text-[14px]" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
