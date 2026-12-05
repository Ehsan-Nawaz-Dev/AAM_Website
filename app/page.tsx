import { ProductDialogProvider } from "@/components/products/ProductDialog";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ProductCatalog } from "@/components/home/ProductCatalog";
import { company, socialLinks } from "@/data/company";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.url,
  logo: `${company.url}/icon.png`,
  description: "Motorcycle spare parts brand based in Multan, Pakistan.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bahar Chowk, Masoom Shah Road, Writers Colony",
    addressLocality: company.location.city,
    addressRegion: company.location.region,
    addressCountry: company.location.countryCode,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: company.whatsapp.international,
    contactType: "customer service",
  },
  sameAs: socialLinks.filter((s) => s.id !== "whatsapp").map((s) => s.href),
};

export default function HomePage() {
  return (
    <ProductDialogProvider>
      <HeroCarousel />
      <ProductCatalog />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </ProductDialogProvider>
  );
}
