import { BrandHighlights } from "@/components/home/BrandHighlights";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { DealerCta } from "@/components/home/DealerCta";
import { Hero } from "@/components/home/Hero";
import { Manufacturing } from "@/components/home/Manufacturing";
import { ProductCatalog } from "@/components/home/ProductCatalog";
import { QualityExplorer } from "@/components/home/QualityExplorer";
import { StoreCta } from "@/components/home/StoreCta";
import { VideoGallery } from "@/components/home/VideoGallery";
import { WhyAamPower } from "@/components/home/WhyAamPower";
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
    <>
      <Hero />
      <BrandHighlights />
      <CategoryShowcase />
      <ProductCatalog />
      <StoreCta />
      <Manufacturing />
      <VideoGallery />
      <WhyAamPower />
      <QualityExplorer />
      <CompanyIntro />
      <DealerCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
