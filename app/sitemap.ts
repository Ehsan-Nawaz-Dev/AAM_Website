import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: company.url, changeFrequency: "monthly", priority: 1 },
    { url: `${company.url}/products`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
