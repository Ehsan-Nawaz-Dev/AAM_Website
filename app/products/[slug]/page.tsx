import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogCard } from "@/components/products/CatalogCard";
import { ProductGallery } from "@/components/products/ProductGallery";
import { buttonOutline, buttonPrimary, buttonSecondary } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { company, productInquiryMessage, storeLink, whatsappLink } from "@/data/company";
import { catalog, productBySlug, products } from "@/data/products";
import { cn } from "@/lib/cn";
import { categoryToneClass } from "@/lib/tones";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = productBySlug[(await params).slug];
  if (!product) return {};
  const title = product.fullName ?? product.name;
  const image = product.gallery[0] ?? product.card;
  return {
    title,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      url: `/products/${product.slug}`,
      title: `${title} | AAM Power`,
      description: product.summary,
      images: [{ url: image.src.src, width: image.src.width, height: image.src.height, alt: image.alt }],
    },
    twitter: { title: `${title} | AAM Power`, description: product.summary, images: [image.src.src] },
  };
}

/** Product detail page for each documented AAM POWER product line. */
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = productBySlug[(await params).slug];
  if (!product) notFound();

  const name = product.fullName ?? product.name;
  const related = catalog.filter((c) => c.slug && c.slug !== product.slug).slice(0, 3);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: company.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${company.url}/products` },
      { "@type": "ListItem", position: 3, name, item: `${company.url}/products/${product.slug}` },
    ],
  };

  return (
    <div className={categoryToneClass(product.category)}>
      <nav aria-label="Breadcrumb" className="border-b border-light-outline-variant bg-light-surface-container-low">
        <ol className="page-container flex flex-wrap items-center gap-gutter-xs py-gutter-sm font-label text-label-sm text-light-on-surface-variant">
          <li>
            <Link href="/" className="hover:text-light-primary hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/products" className="hover:text-light-primary hover:underline">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-light-on-surface">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="page-container py-gutter-xl">
        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <ProductGallery name={product.name} images={product.gallery.length ? [...product.gallery, product.card] : [product.card]} />
          </div>

          <div className="flex flex-col gap-gutter-md lg:sticky lg:top-24 lg:col-span-5 lg:self-start" data-reveal>
            <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-light-on-surface-variant">
              <span aria-hidden="true" className="size-2 rounded-full bg-(--tone)" />
              {product.category}
            </span>
            <h1 className="text-balance font-display text-display-lg-mobile text-light-primary md:text-display-lg">{name}</h1>
            <ul className="flex flex-wrap gap-gutter-xs" aria-label="Highlights">
              {product.highlights.map((h) => (
                <li key={h} className="rounded-full bg-(--tone-soft) px-gutter-sm py-0.5 font-label text-label-sm text-(--tone-ink)">
                  {h}
                </li>
              ))}
            </ul>
            <p className="font-body text-body-lg text-light-on-surface-variant">{product.description}</p>
            {product.note ? <p className="font-body text-body-md text-light-on-surface-variant">{product.note}</p> : null}
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              <a href={storeLink(`/products/${product.slug}`)} className={buttonSecondary}>
                <Icon name="cart" className="text-[18px]" />
                Buy Online
              </a>
              <a href={whatsappLink(productInquiryMessage(product.name))} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                <Icon name="whatsapp" className="text-[18px]" />
                Inquire on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link href="/#dealers" className={buttonOutline}>
                Become a Dealer
              </Link>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Buy online at the{" "}
              <a href={storeLink()} className="text-light-primary underline-offset-2 hover:underline">
                AAM POWER Online Store
              </a>{" "}
              and pay cash on delivery.
            </p>
          </div>
        </div>

        {/* Key features */}
        <section aria-labelledby="features-title" className="mt-section" data-reveal>
          <h2 id="features-title" className="mb-gutter-lg font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
            Key Features
          </h2>
          <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2" data-reveal-stagger>
            {product.features.map((f) => (
              <li key={f.title} className="flex gap-gutter-md border-t-2 border-(--tone) bg-light-surface-container-lowest p-gutter-lg shadow-sm">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded bg-(--tone-soft) text-[18px] text-(--tone-ink)">
                  <Icon name="check" strokeWidth={2.4} />
                </span>
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">{f.title}</h3>
                  <p className="mt-1 font-body text-body-md text-light-on-surface-variant">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* More products */}
        <section aria-labelledby="related-title" className="mb-section mt-section" data-reveal>
          <div className="mb-gutter-lg flex flex-wrap items-end justify-between gap-gutter-md">
            <h2 id="related-title" className="font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
              More AAM POWER Parts
            </h2>
            <Link href="/products" className={cn("inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline")}>
              View Full Catalog
              <Icon name="arrowForward" className="text-[18px]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => (
              <CatalogCard key={item.id} item={item} index={i} heading="h3" />
            ))}
          </div>
        </section>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
    </div>
  );
}
