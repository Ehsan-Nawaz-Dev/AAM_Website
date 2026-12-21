import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { products } from "@/data/products";

/** Built once into a plain file (the site is served as plain files). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: company.url, changeFrequency: "monthly", priority: 1 },
    { url: `${company.url}/products`, changeFrequency: "monthly", priority: 0.9 },
    ...products.map((p) => ({
      url: `${company.url}/products/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["/about", "/contact", "/feedback", "/follow-us"].map((path) => ({
      url: `${company.url}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
