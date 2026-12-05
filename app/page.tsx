import { ProductDialogProvider } from "@/components/products/ProductDialog";
import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Showcase } from "@/components/sections/Showcase";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Technology } from "@/components/sections/Technology";
import { BrandBanner } from "@/components/sections/BrandBanner";
import { Contact } from "@/components/sections/Contact";
import { company, socialLinks } from "@/data/company";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.url,
  logo: `${company.url}/icon.png`,
  slogan: company.slogan,
  description: "Motorcycle spare parts manufacturer and brand based in Multan, Pakistan.",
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
      <Hero />
      <BrandIntro />
      <FeaturedProducts />
      <Showcase />
      <WhyChoose />
      <Technology />
      <BrandBanner />
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
    </ProductDialogProvider>
  );
}
