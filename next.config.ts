import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Photographs use 75; transparent product cut-outs use 85 to keep edges crisp.
    qualities: [75, 85],
  },
};

export default nextConfig;
