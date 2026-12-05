import { advantages, marqueeItems } from "@/data/content";
import { company } from "@/data/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { Icon } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";
import { Swoosh } from "@/components/ui/Swoosh";
import { cn } from "@/lib/cn";
import { cycleToneClass, toneClass, type Tone } from "@/lib/tones";

const advantageTones: Tone[] = ["crimson", "gold", "azure", "royal", "flame", "crimson"];

function MarqueeRow() {
  return (
    <div className="flex shrink-0 items-center">
      {marqueeItems.map((item, i) => (
        <span key={item} className={cn(cycleToneClass(i + 1), "flex items-center")}>
          <span className="px-6 font-display text-[clamp(2.5rem,6vw,5.25rem)] leading-none tracking-[-0.03em] text-outline text-(--tone-light)/60 sm:px-10">
            {item}
          </span>
          <Swoosh className="h-3 w-12 text-crimson-500" />
        </span>
      ))}
    </div>
  );
}

export function WhyChoose() {
  return (
    <section data-nav-section="about" aria-labelledby="why-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      {/* Atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgb(13_45_108/0.75)_0%,rgb(0_11_36/0)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_0%_100%,rgb(187_0_29/0.16)_0%,rgb(0_11_36/0)_70%)]" />
        <div className="glow tone-azure -left-[14%] top-[10%] size-[42rem] opacity-[0.24]" />
        <div className="glow tone-gold right-[-10%] top-[48%] size-[34rem] opacity-[0.14]" />
        <Peaks className="absolute -right-[18%] bottom-[-12%] w-[85%] text-white/[0.05]" />
      </div>

      {/* Product-line marquee */}
      <div aria-hidden="true" className="overflow-hidden border-b border-white/10 py-8 sm:py-10">
        <div className="flex w-max animate-marquee will-change-transform">
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>

      <div className="shell py-24 sm:py-28 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow reveal="fade-up" className="text-crimson-300">
              Why {company.name}
            </Eyebrow>
            <h2 id="why-title" data-reveal="words" className="mt-6 font-display text-display">
              <SplitWords text="What you get with every AAM POWER part." />
            </h2>
          </div>
          <p data-reveal="fade-up" className="text-lg leading-relaxed text-white/70 lg:col-span-5 lg:pt-16">
            Riders want parts they can trust; mechanics want parts that fit first time. Every advantage below comes straight from how
            AAM POWER products are designed and made.
          </p>
        </div>

        <ul data-reveal="stagger" className="mt-16 grid gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {advantages.map((a, i) => (
            <li
              key={a.title}
              data-reveal-item
              className={cn(toneClass[advantageTones[i % advantageTones.length]], "group relative bg-navy-950 p-7 transition-colors duration-500 hover:bg-[#04153a] sm:p-9")}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-(--tone) transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              <div className="flex items-start justify-between">
                <span className="inline-flex size-12 items-center justify-center rounded-sm bg-(--tone)/20 text-(--tone-light) transition-[background-color,color,transform] duration-500 ease-expo group-hover:-translate-y-1 group-hover:bg-(--tone-light) group-hover:text-navy-950">
                  <Icon name={a.icon} className="text-[1.4rem]" />
                </span>
                <span className="font-mono text-xs text-white/35">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-8 font-display text-[1.45rem] leading-tight">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
