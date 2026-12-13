import type { NextConfig } from "next";

const isPages = process.env.GH_PAGES === "1";
const basePath = isPages ? "/niva-store" : "";

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath,
        assetPrefix: basePath || undefined,
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  images: {
    unoptimized: isPages,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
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
