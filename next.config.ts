import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      // Wolf merged into the Sub-Zero & Wolf page (spec 021).
      { source: "/brands/wolf", destination: "/brands/sub-zero", permanent: true },
      // Template post rewritten as the disposal guide (SEO plan, stage 5).
      { source: "/blog/disposal-humming", destination: "/blog/garbage-disposal-not-working", permanent: true },
      { source: "/blog/washer-wont-spin", destination: "/blog/washer-not-spinning", permanent: true },
      { source: "/blog/ice-maker-not-making-ice", destination: "/blog/ice-maker-not-working", permanent: true },
      // The owner does not repair Miele (2026-12-13).
      { source: "/brands/miele", destination: "/brands", permanent: true },
    ];
  },
};

export default nextConfig;
