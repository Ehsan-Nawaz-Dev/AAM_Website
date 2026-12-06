import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/products/CatalogBrowser";
import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/data/company";

const title = "Spare Parts Catalog";
const description =
  "Browse AAM Power motorcycle spare parts: brake shoes, air filters, control cables, LED flasher relays, levers, wheel spokes, spark plugs, bearings and more. Search by name or filter by category.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: { url: "/products", title: `${title} | AAM Power`, description },
  twitter: { title: `${title} | AAM Power`, description },
};

/** View Products page (design: power_website_redesign/aam_power_view_products). */
export default function ProductsPage() {
  return (
    <div className="page-container mb-section py-gutter-xl">
      {/* Page Header */}
      <section className="mb-gutter-xl flex flex-col justify-between gap-gutter-md md:flex-row md:items-end" data-reveal>
        <div>
          <h1 className="font-display text-display-lg-mobile text-light-primary md:text-display-lg">{title}</h1>
          <p className="mt-1 max-w-prose font-body text-body-lg text-light-on-surface-variant">
            Browse genuine AAM POWER spare parts by name or category, and open any featured part for its full specs.
          </p>
        </div>
        <a
          href={whatsappLink("Hello AAM POWER, I am looking for a spare part.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm self-start rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-sm font-label text-label-lg text-light-primary transition-colors duration-120 ease-state-change hover:bg-light-surface-container-low md:self-auto"
        >
          <Icon name="whatsapp" className="text-[18px]" />
          <span>
            Ask About a Part<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </span>
        </a>
      </section>

      <CatalogBrowser />
    </div>
  );
}
