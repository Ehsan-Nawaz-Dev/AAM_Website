import type { NextConfig } from "next";

/**
 * The AAM POWER brand website is built as plain files (`npm run build` → out/)
 * that any web host can serve; it has no server, database or admin panel.
 * Shopping happens in the separate online store (company.storeUrl).
 */
const nextConfig: NextConfig = {
  output: "export",
  // Pages as folders (about/index.html), so every host serves /about/ without rewrite rules.
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // No image server for plain files: photos are served as prepared in assets/images (scripts/prepare-images.mjs).
    unoptimized: true,
  },
};

export default nextConfig;
