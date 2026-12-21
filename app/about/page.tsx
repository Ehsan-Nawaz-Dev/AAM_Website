import { Journey } from "@/components/about/Journey";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { buttonOutline, buttonPrimary } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { company } from "@/data/company";
import { photos } from "@/data/images";
import { cn } from "@/lib/cn";
import { toneClass, type Tone } from "@/lib/tones";

const title = "About AAM Power";
const description =
  "AAM POWER makes motorcycle spare parts in Multan, Pakistan: brake shoes, air filters, levers, control cables, flasher relays, wheel spokes and more.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: `${title} | AAM Power`, description },
  twitter: { title: `${title} | AAM Power`, description },
};

/** Range overview (in place of the design's key figures), taken from the catalog. */
const range: { tone: Tone; name: string; label: string; text: string }[] = [
  { tone: "crimson", name: "Braking", label: "Brake shoes & levers", text: "Soft-braking brake shoes, and clutch & brake levers in black and chrome." },
  { tone: "navy", name: "Engine", label: "Filters, plugs & more", text: "Air filters, spark plugs, piston kits, oil seals, outer clutches and magnet plates." },
  { tone: "gold", name: "Electrical", label: "Relays & switches", text: "2-pin LED flasher relays, ignition switches and magnet plates." },
  { tone: "azure", name: "Wheels & Drive", label: "Spokes, bearings & chains", text: "Wheel spokes and nipples, bearings, chain & sprocket sets and sprocket panels." },
];

/** Quality pillars, each claim taken from the official product descriptions. */
const pillars = [
  {
    icon: "verified",
    tone: "crimson",
    title: "Quality Raw Materials",
    text: "Brake shoes and wheel spokes are made from imported raw material, and clutch and brake levers from high-quality raw materials.",
  },
  {
    icon: "wrench",
    tone: "azure",
    title: "Made to Fit",
    text: "Air filters have virgin plastic caps for a perfect fit in 70cc models, and control cables are made as a direct replacement for the original cables.",
  },
  {
    icon: "chat",
    tone: "gold",
    title: "Help on WhatsApp",
    text: `Ask about any part on WhatsApp at ${company.whatsapp.display}, or visit us at Bahar Chowk, Multan.`,
  },
] as const;

/** About page (design: power_website_redesign/aam_power_about). */
export default function AboutPage() {
  return (
    <>
      {/* Hero Intro */}
      <PageHeader
        eyebrow="About AAM POWER"
        title="Built for Pakistan's Everyday Riders & Workshops"
        description={`Based in ${company.location.city}, ${company.mark} makes motorcycle spare parts — brake shoes, air filters, clutch and brake levers, control cables, flasher relays, wheel spokes and more — from quality materials for a precise fit and a long working life.`}
        actions={
          <>
            <Link href="/products" className={buttonPrimary}>
              Explore Spare Parts
              <Icon name="arrowForward" className="text-[18px]" />
            </Link>
            <Link href="/contact" className={buttonOutline}>
              Contact Us
            </Link>
          </>
        }
        aside={
          <div className="relative h-72 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low shadow-sm sm:h-80 lg:h-[360px]">
            <Image
              src={photos.aboutBrakePlus}
              alt="AAM POWER brake shoes beside their yellow AAM Power Plus soft brake lining box"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />

      <div className="page-container py-gutter-xl">
        {/* Our range */}
        <section aria-labelledby="range-title" className="grid grid-cols-1 gap-gutter-lg pb-gutter-xl sm:grid-cols-2 lg:grid-cols-4">
          <h2 id="range-title" className="sr-only">
            Our range
          </h2>
          {range.map((r) => (
            <div
              key={r.name}
              className={cn(
                toneClass[r.tone],
                "flex flex-col gap-1 rounded-md border border-t-[3px] border-light-outline-variant border-t-(--tone) bg-light-surface-container-lowest p-gutter-lg shadow-sm",
              )}
              data-reveal
            >
              <span className="font-display text-headline-lg-mobile text-(--tone-strong) md:text-headline-lg">{r.name}</span>
              <span className="font-label text-label-lg text-light-on-surface">{r.label}</span>
              <span className="font-body text-body-md text-light-on-surface-variant">{r.text}</span>
            </div>
          ))}
        </section>

        <Journey />

        {/* Quality Pillars */}
        <section aria-labelledby="pillars-title" className="pb-section pt-gutter-md">
          <div className="mb-gutter-lg" data-reveal>
            <h2 id="pillars-title" className="font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
              Why Choose AAM POWER
            </h2>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
              “{company.slogan}”
            </p>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3" data-reveal>
            {pillars.map((p) => (
              <article key={p.title} className="flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg">
                <IconTile icon={p.icon} tone={p.tone} variant="solid" />
                <h3 className="font-title text-title-lg text-light-on-surface">{p.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{p.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
