import Image from "next/image";
import Link from "next/link";
import { buttonPrimary } from "@/components/ui/button-styles";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/data/company";
import { photos } from "@/data/images";

/** "Company Introduction": editorial layout around the brand's packaging slogan. */
export function CompanyIntro() {
  return (
    <section aria-labelledby="company-title" className="relative overflow-hidden bg-light-surface-container-low py-section">
      <div className="page-container grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-x-16">
        {/* Photographs */}
        <div className="relative pb-16 sm:pb-20 lg:col-span-6 lg:pb-24">
          <div className="relative aspect-[1.06] overflow-hidden rounded-lg shadow-lg sm:w-[86%]" data-reveal="clip">
            <Image
              src={photos.showcaseLevers}
              alt="AAM POWER levers in black and chrome finishes laid out side by side"
              fill
              sizes="(min-width: 1280px) 520px, (min-width: 1024px) 44vw, (min-width: 640px) 80vw, 100vw"
              quality={75}
              placeholder="blur"
              className="parallax object-cover"
            />
          </div>
          <div
            className="absolute bottom-0 right-0 w-[58%] overflow-hidden rounded-lg border-4 border-light-surface-container-low shadow-lg sm:w-[52%]"
            data-reveal="clip"
          >
            <div className="relative aspect-[1.49]">
              <Image
                src={photos.aboutBearings}
                alt="Two AAM POWER bearings with orange seals beside their blue AAM Power bearing box"
                fill
                sizes="(min-width: 1024px) 300px, 55vw"
                quality={75}
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="flex flex-col gap-gutter-md lg:col-span-6" data-reveal>
          <Eyebrow>Our company</Eyebrow>
          <h2 id="company-title" className="text-balance font-display text-headline-lg-mobile text-light-primary md:text-display-lg">
            A Multan Brand Built on One Promise
          </h2>
          <blockquote className="border-l-4 border-light-secondary pl-gutter-md">
            <p className="font-display text-headline-md text-light-secondary md:text-headline-lg">“{company.slogan}”</p>
            <footer className="mt-1 font-mono text-mono-sm uppercase text-light-on-surface-variant">Printed on AAM POWER packaging</footer>
          </blockquote>
          <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
            {company.mark} makes motorcycle spare parts in {company.location.city}, {company.location.country}. The range covers braking, engine,
            electrical, wheel and drive parts — brake shoes, air filters, clutch and brake levers, control cables, flasher relays, wheel spokes and
            more.
          </p>
          <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
            Every line is made from quality materials for a precise fit and a long working life, and our team answers questions about parts, stock
            and orders directly on WhatsApp.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
            <Link href="/about" className={buttonPrimary}>
              About AAM POWER
              <Icon name="arrowForward" className="text-[18px]" />
            </Link>
            <Link href="/contact" className="link-line inline-flex items-center gap-gutter-xs pb-0.5 font-label text-label-lg text-light-primary">
              Contact Us
            </Link>
          </div>
          <a
            href={company.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-gutter-xs font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            <Icon name="locationOn" className="mt-0.5 shrink-0 text-[18px] text-light-secondary" />
            {company.location.address}
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
