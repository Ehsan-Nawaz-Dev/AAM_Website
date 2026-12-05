import { products } from "@/data/products";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { ProductCard } from "@/components/products/ProductCard";
import { CompleteRange } from "@/components/products/CompleteRange";

export function FeaturedProducts() {
  return (
    <section
      id="products"
      data-nav-section="products"
      aria-labelledby="products-title"
      className="relative isolate overflow-hidden bg-surface-low py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-navy-900/[0.08]" />
        <div className="glow tone-azure -left-[14%] top-[2%] size-[44rem] opacity-[0.16]" />
        <div className="glow tone-gold -right-[12%] top-[36%] size-[40rem] opacity-[0.2]" />
        <div className="glow tone-crimson bottom-[-10%] left-[28%] size-[34rem] opacity-[0.08]" />
      </div>
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow reveal="fade-up">Our Products</Eyebrow>
            <h2 id="products-title" data-reveal="words" className="mt-6 font-display text-display text-navy-900">
              <SplitWords text="From the brakes to the wheels." />
            </h2>
          </div>
          <p data-reveal="fade-up" className="text-lg leading-relaxed text-ink-soft lg:col-span-5">
            Six core AAM POWER product lines, each built around the features that matter on the road — controlled braking, cleaner
            airflow, responsive controls, steady signalling and strong wheels.
          </p>
        </div>

        <div data-reveal="stagger" data-reveal-start="top 80%" className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>

        <CompleteRange />
      </div>
    </section>
  );
}
