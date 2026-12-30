import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets phones on the office network run the dev server (development only)
  allowedDevOrigins: ["192.168.10.125"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // every quality an <Image> asks for must be listed (75 is the default)
    qualities: [75, 90],
  },
  turbopack: {
    // this folder is the project; ignore the lock file one level up
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
