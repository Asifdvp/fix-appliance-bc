import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // AVIF first (smaller), WebP fallback. q50 is used under the heavy dark overlays of the page heroes.
    formats: ["image/avif", "image/webp"],
    qualities: [40, 50, 75],
  },
  async redirects() {
    return [
      // Wolf merged into the Sub-Zero & Wolf page (spec 021).
      { source: "/brands/wolf", destination: "/brands/sub-zero", permanent: true },
      // Template post rewritten as the disposal guide (SEO plan, stage 5).
      { source: "/blog/disposal-humming", destination: "/blog/garbage-disposal-not-working", permanent: true },
      { source: "/blog/washer-wont-spin", destination: "/blog/washer-not-spinning", permanent: true },
      { source: "/blog/ice-maker-not-making-ice", destination: "/blog/ice-maker-not-working", permanent: true },
      { source: "/blog/oven-uneven-heat", destination: "/blog/oven-not-heating", permanent: true },
      // Design template posts removed (2026-12-13).
      ...[
        "seasonal-maintenance-checklist",
        "extend-appliance-lifespan",
        "lower-fridge-energy-bill",
        "cooktop-glass-care",
        "efficient-laundry-habits",
      ].map((slug) => ({ source: `/blog/${slug}`, destination: "/blog", permanent: true })),
      // The owner does not repair Miele (2026-12-13).
      { source: "/brands/miele", destination: "/brands", permanent: true },
    ];
  },
};

export default nextConfig;
