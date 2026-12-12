import { serializeJsonLd } from "@/shared/lib/seo";

/** Structured data for search engines (server component, no visible output). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
