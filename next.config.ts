import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "storage.googleapis.com" },
    ],
  },
  serverExternalPackages: ["firebase-admin"],
  async redirects() {
    return [
      // "/index" showed a copy of the homepage, so Google flagged it as a duplicate
      { source: "/index", destination: "/", permanent: true },
      // an old address Google still remembers, sent to the page that replaced it
      { source: "/health/hair-loss", destination: "/health/hair-loss-treatments", permanent: true },
    ];
  },
};

export default nextConfig;