import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/constants";

/** All crawlers may read the site; API routes are not pages. AI search crawlers are allowed like any search bot. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
