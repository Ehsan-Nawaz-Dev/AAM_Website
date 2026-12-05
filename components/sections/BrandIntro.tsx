import Image from "next/image";
import { aboutPillars } from "@/data/content";
import { company } from "@/data/company";
import { photos } from "@/data/images";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { Swoosh } from "@/components/ui/Swoosh";

const rangeChips = ["Braking", "Filtration", "Controls", "Electrical", "Engine", "Wheels", "Security"];

export function BrandIntro() {
  return (
    <section id="about" data-nav-section="about" aria-labelledby="about-title" className="relative bg-white py-24 sm:py-28 lg:py-36">
      <div className="shell">
        {/* Heading row */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow reveal="fade-up">About {company.name}</Eyebrow>
            <h2 id="about-title" data-reveal="words" className="mt-6 font-display text-display text-navy-900">
              <SplitWords text="Motorcycle spare parts, made to do one job well — ride after ride." />
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <p data-reveal="fade-up" className="text-lg leading-relaxed text-ink-soft">
              {company.mark} is a registered motorcycle spare parts brand from {company.location.city}, {company.location.country}. Our
              range covers the parts riders depend on every day — brake shoes, air filters, clutch and brake levers, control cables, LED
              flasher relays and wheel spokes — along with engine, electrical and security parts.
            </p>
            <ul data-reveal="stagger" className="mt-7 flex flex-wrap gap-2" aria-label="Product categories">
              {rangeChips.map((chip) => (
                <li key={chip} data-reveal-item className="rounded-sm border border-line px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-navy-900">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visual + pillars */}
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="relative mb-10 sm:mb-14 lg:col-span-7 lg:mb-0 lg:self-start">
            <div className="relative aspect-[5/4] chamfer-tl [--cut-x:2.5rem] [--cut-y:4.3rem] sm:[--cut-x:3.5rem] sm:[--cut-y:6rem]">
              <div data-reveal="image" className="absolute inset-0 overflow-hidden bg-surface-mid">
                <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
                  <Image
                    data-reveal-img
                    src={photos.aboutBrakePlus}
                    alt="AAM POWER brake shoe beside its AAM Power Plus soft brake lining packaging"
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    placeholder="blur"
                    className="object-cover object-[45%_50%]"
                  />
                </div>
              </div>
            </div>
            {/* Inset photo */}
            <div data-reveal="fade-right" data-reveal-delay="0.25" className="absolute -bottom-10 right-4 w-[44%] sm:-bottom-14 sm:right-8 lg:-right-10">
              <div className="relative aspect-[4/3] overflow-hidden bg-white p-2 shadow-[0_30px_60px_-30px_rgb(0_25_73/0.45)] sm:p-3">
                <div className="relative h-full w-full overflow-hidden">
                  <Image src={photos.aboutBearings} alt="AAM POWER bearings with orange seals beside their AAM POWER box" fill sizes="(min-width: 1024px) 26vw, 44vw" placeholder="blur" className="object-cover" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col pt-6 lg:col-span-5 lg:pt-0">
            <ol data-reveal="stagger" className="divide-y divide-line-soft border-y border-line-soft">
              {aboutPillars.map((p, i) => (
                <li key={p.title} data-reveal-item className="group grid grid-cols-[auto_1fr] gap-x-5 py-7">
                  <span className="font-mono text-xs text-crimson-600">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-faint">{p.kicker}</p>
                    <h3 className="mt-2 font-display text-[1.5rem] leading-tight text-navy-900">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <figure data-reveal="fade-up" className="mt-10 bg-navy-900 p-7 text-white chamfer-br [--cut-x:1.5rem] [--cut-y:2.6rem] sm:p-9">
              <Swoosh className="h-3 w-12 text-crimson-500" />
              <blockquote className="mt-5 font-display text-[1.9rem] leading-tight sm:text-[2.2rem]">
                <p>“{company.slogan}”</p>
              </blockquote>
              <figcaption className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/60">
                The promise printed on {company.name} packaging
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
