import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Always put metadata in <head> (no streaming), so every crawler and SEO tool sees it.
  htmlLimitedBots: /.*/,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/blog/كشف%20تسربات%20المياه%20بدون%20تكسير%20في%20الخرج",
        destination: "/services/water-leak-detection",
        permanent: true,
      },
      {
        source: "/blog/كشف تسربات المياه بدون تكسير في الخرج",
        destination: "/services/water-leak-detection",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
