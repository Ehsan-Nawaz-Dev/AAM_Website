import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CatalogBrowser } from "@/components/products/CatalogBrowser";
import { buttonOutline } from "@/components/ui/button-styles";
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
    <>
      <PageHeader
        eyebrow="AAM POWER range"
        title={title}
        description="Browse genuine AAM POWER spare parts by name or category, and open any featured part for its full specs."
        actions={
          <a
            href={whatsappLink("Hello AAM POWER, I am looking for a spare part.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonOutline}
          >
            <Icon name="whatsapp" className="text-[18px] text-whatsapp" />
            <span>
              Ask About a Part<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </span>
          </a>
        }
      />

      <div className="page-container mb-section py-gutter-xl">
        <CatalogBrowser />
      </div>
    </>
  );
}
