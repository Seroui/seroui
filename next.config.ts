import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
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
        source: "/",
        destination: "/docs/introduction",
        permanent: false,
      },
      {
        source: "/docs/components/cards-layout/badge-tag-chip",
        destination: "/docs/components/feedback/status-badge",
        permanent: true,
      },
      {
        source: "/docs/components/data-display/badge-tag-chip",
        destination: "/docs/components/feedback/status-badge",
        permanent: true,
      },
      {
        source: "/docs/components/cards-layout/stat-card",
        destination: "/docs/components/data-display/stat-card",
        permanent: true,
      },
      {
        source: "/docs/components/cards-layout/timeline",
        destination: "/docs/components/data-display/timeline",
        permanent: true,
      },
      {
        source: "/docs/components/data-display/tree-view",
        destination: "/docs/components/data-display/cascade",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
