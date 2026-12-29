import type { NextConfig } from "next";

/**
 * Content Security Policy: the browser only loads scripts, styles, fonts and requests from this site, map tiles from
 * OpenStreetMap, and lets no other site frame the pages. Inline scripts stay allowed because Next.js writes them into
 * every statically rendered page (nonces would make each page dynamic). `blob:` covers the booking photo previews.
 * When analytics (GA4) is added, add its hosts to script-src, img-src and connect-src.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://tile.openstreetmap.org",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/**
 * Security headers on every response (pre-deploy audit 2026-12-27). HSTS is not set here: nginx terminates TLS and
 * sends it. The CSP is left out in development, where React and hot reload need eval and websockets.
 */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  // The default in modern browsers, stated explicitly; OpenStreetMap's tile policy needs the Referer.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY }]
    : []),
];

const nextConfig: NextConfig = {
  output: "standalone",
  // Do not announce the framework in an "X-Powered-By: Next.js" header.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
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
