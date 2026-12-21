import type { MetadataRoute } from "next";
import { company } from "@/data/company";

/** Built once into a plain file (the site is served as plain files). */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // A test copy of the site (NEXT_PUBLIC_SITE_NOINDEX=1) asks search engines to stay away entirely.
  if (process.env.NEXT_PUBLIC_SITE_NOINDEX === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${company.url}/sitemap.xml`,
  };
}
