import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets phones on the office network run the dev server (development only)
  allowedDevOrigins: ["192.168.10.125"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
