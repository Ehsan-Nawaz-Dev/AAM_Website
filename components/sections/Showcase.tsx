import Image from "next/image";
import { showcase } from "@/data/content";
import { cn } from "@/lib/cn";
import { productToneClass } from "@/lib/tones";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { Icon } from "@/components/ui/Icon";
import { ExploreButton } from "@/components/products/ProductDialog";

export function Showcase() {
  return (
    <section data-nav-section="products" aria-labelledby="showcase-title" className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow reveal="fade-up" className="justify-center">
            Product Showcase
          </Eyebrow>
          <h2 id="showcase-title" data-reveal="words" className="mt-6 font-display text-display text-navy-900">
            <SplitWords text="A closer look at what goes into every part." />
          </h2>
        </div>

        <div className="mt-20 space-y-28 lg:mt-28 lg:space-y-40">
          {showcase.map((item, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={item.slug}
                className={cn(productToneClass(item.slug), "grid items-center gap-10 lg:grid-cols-12 lg:gap-16")}
                aria-labelledby={`showcase-${item.slug}`}
              >
                {/* Image */}
                <div className={cn("relative lg:col-span-7", reverse && "lg:order-2")}>
                  <span
                    aria-hidden="true"
                    data-reveal="fade"
                    className={cn(
                      "absolute -bottom-4 h-[72%] w-[58%] bg-(--tone-soft) sm:-bottom-7",
                      reverse ? "-right-3 sm:-right-7" : "-left-3 sm:-left-7",
                    )}
                  />
                  <div
                    className={cn(
                      "relative aspect-[4/3.15] [--cut-x:2.5rem] [--cut-y:4.3rem] sm:[--cut-x:3.5rem] sm:[--cut-y:6rem]",
                      reverse ? "chamfer-tr" : "chamfer-tl",
                    )}
                  >
                    <div data-reveal="image" data-reveal-dir={reverse ? "left" : "right"} className="absolute inset-0 overflow-hidden bg-surface-mid">
                      <div data-parallax="7" className="absolute inset-x-0 -inset-y-[9%]">
                        <Image
                          data-reveal-img
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 56vw, 100vw"
                          placeholder="blur"
                          className="object-cover"
                          style={{ objectPosition: item.focus }}
                        />
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -bottom-10 select-none font-display text-[clamp(6rem,14vw,11rem)] leading-none text-outline text-(--tone)/70 lg:-bottom-14",
                      reverse ? "-left-2 lg:-left-8" : "-right-2 lg:-right-8",
                    )}
                  >
                    {item.index}
                  </span>
                </div>

                {/* Copy */}
                <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
                  <p data-reveal="fade-up" className="eyebrow text-(--tone-strong)">
                    <span className="font-mono">{item.index}</span>
                    <span aria-hidden="true" className="h-px w-8 bg-current" />
                    <span>{item.category}</span>
                  </p>
                  <h3 id={`showcase-${item.slug}`} data-reveal="words" className="mt-6 font-display text-heading text-navy-900 lg:text-[2.75rem]">
                    <SplitWords text={item.title} />
                  </h3>
                  <p data-reveal="fade-up" className="mt-6 text-lg leading-relaxed text-ink-soft">
                    {item.text}
                  </p>

                  <dl data-reveal="stagger" className="mt-10 grid grid-cols-3 border-t-2 border-(--tone)">
                    {item.specs.map((spec) => (
                      <div key={spec.label} data-reveal-item className="flex flex-col border-r border-line py-5 pr-3 last:border-r-0 sm:pr-5 [&:not(:first-child)]:pl-3 sm:[&:not(:first-child)]:pl-5">
                        <dt className="order-2 mt-2 text-[0.8125rem] leading-snug text-ink-soft">{spec.label}</dt>
                        <dd className="order-1 font-display text-[1.6rem] leading-none text-navy-900 sm:text-[2rem]">
                          {spec.count !== undefined ? (
                            <>
                              <span data-count-to={spec.count}>{spec.count}</span>
                              {spec.suffix}
                            </>
                          ) : (
                            spec.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {item.footnote ? <p className="mt-4 text-sm text-ink-faint">{item.footnote}</p> : null}

                  <div data-reveal="fade-up" className="mt-9">
                    <ExploreButton slug={item.slug} className="btn btn-outline">
                      <span>Explore {item.category}</span>
                      <Icon name="arrowRight" className="btn-icon" />
                    </ExploreButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
