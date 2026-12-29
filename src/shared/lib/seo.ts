import type { Metadata } from "next";
import { absoluteUrl, CONTACT, SAME_AS, SERVICE_COUNTIES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants";
import { HOME_TOWN, SERVICE_TOWNS } from "@/content/service-area";
import { SERVICES } from "@/content/services";
import type { FaqItem } from "@/types";

/** Stable id of the business node, so page-level schema can point at it instead of repeating it. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

type JsonLdNode = Record<string, unknown>;

/** The counties we serve plus Baltimore City, an independent city outside any county (owner list, 2026-12-23). */
const REGIONS_SERVED: JsonLdNode[] = [
  ...SERVICE_COUNTIES.map((county) => ({ "@type": "AdministrativeArea", name: `${county}, MD` })),
  { "@type": "City", name: "Baltimore, MD" },
];

/**
 * The one LocalBusiness node for the whole site (rendered in the root layout).
 * The address matches the Google Business Profile, street included (2026-12-23), until the owner decides on a hidden
 * service-area address (BACKLOG). Hours mirror `HOURS` in constants; keep both in step with the Google Business Profile.
 */
export function businessJsonLd(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/brand/logo.png"),
    image: absoluteUrl("/images/photos/hero-technician-washer.jpg"),
    telephone: CONTACT.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.street,
      addressLocality: HOME_TOWN.name,
      postalCode: CONTACT.zip,
      addressRegion: "MD",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "21:00",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "08:00", closes: "20:00" },
    ],
    areaServed: [
      ...SERVICE_TOWNS.map(({ name, county }) => ({
        "@type": "City",
        name: `${name}, MD`,
        containedInPlace: { "@type": "AdministrativeArea", name: `${county}, MD` },
      })),
      ...REGIONS_SERVED,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Appliance repair services",
      itemListElement: SERVICES.map(({ slug, repairLabel }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: repairLabel, url: absoluteUrl(`/services/${slug}`) },
      })),
    },
    sameAs: [...SAME_AS],
  };
}

export type BreadcrumbItem = { label: string; href?: string };

/** BreadcrumbList from the visible breadcrumb. Google allows the last item (the current page) without a URL. */
export function breadcrumbJsonLd(crumbs: BreadcrumbItem[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      ...(href ? { item: absoluteUrl(href) } : {}),
    })),
  };
}

/**
 * FAQPage from the visible FAQ (spec 024). Google limits FAQ rich results to a few sites, but the markup still tells
 * answer engines which text answers which question.
 */
export function faqPageJsonLd(items: readonly FaqItem[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** A repair service offered by the business (service and brand pages). */
export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
  areaServed,
  brands,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  /** A single town (town pages); the default is every county we serve plus Baltimore City. */
  areaServed?: string;
  /** Brands the service covers (brand pages). */
  brands?: readonly string[];
}): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: { "@id": BUSINESS_ID },
    areaServed: areaServed ? { "@type": "City", name: `${areaServed}, MD` } : REGIONS_SERVED,
    ...(brands && { brand: brands.map((name) => ({ "@type": "Brand", name })) }),
  };
}

/** "Dec 13, 2026" (the date shown on a post) as an ISO date, read as a calendar day with no time zone shift. */
export function isoDate(shown: string): string {
  const date = new Date(`${shown} 12:00 UTC`);
  if (Number.isNaN(date.getTime())) throw new Error(`Unreadable post date: ${shown}`);
  return date.toISOString().slice(0, 10);
}

/**
 * A written article (blog post). `image` is a site path and `date` the publication date shown on the post.
 * The byline is the business itself, so the author is the site's one business node rather than a second, differently
 * named organization.
 */
export function articleJsonLd({
  headline,
  description,
  path,
  image,
  date,
}: {
  headline: string;
  description: string;
  path: string;
  image: string;
  date: string;
}): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image: absoluteUrl(image),
    datePublished: isoDate(date),
    mainEntityOfPage: absoluteUrl(path),
    // Named in full, not only by @id: Google reads author.name and publisher.logo from the Article itself.
    author: { "@type": "Organization", "@id": BUSINESS_ID, name: SITE_NAME, url: absoluteUrl("/") },
    publisher: {
      "@type": "Organization",
      "@id": BUSINESS_ID,
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: absoluteUrl("/images/brand/logo.png") },
    },
  };
}

/** `<script>` payload: `<` is escaped so the JSON can never close the script tag. */
export const serializeJsonLd = (data: JsonLdNode) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Short brand name appended to page titles. */
const BRAND_SUFFIX = "Fix Appliance";
/** Google shows about 60 characters of a page title. */
const TITLE_LIMIT = 60;

/** Default Open Graph image (a real job photo, 1200×630). */
export const OG_IMAGE = {
  url: "/images/og/default.jpg",
  width: 1200,
  height: 630,
  alt: "Electric range repaired by Fix Appliance",
} as const;

/**
 * Page metadata with a self-referencing canonical and a complete Open Graph block.
 * Next.js replaces (does not merge) a parent's `openGraph`, so every page builds the whole object here.
 * `title` is the page part only; the root layout template adds the brand. Pass `absoluteTitle` to skip the template.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
  image,
  noindex = false,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Site path of a page-specific image; falls back to the default image. */
  image?: { url: string; alt: string };
  noindex?: boolean;
}): Metadata {
  // Google shows about 60 characters: when the brand suffix would push past that, the keyword-led title stands alone.
  const branded = `${title} | ${BRAND_SUFFIX}`;
  const fullTitle = absoluteTitle ?? (branded.length <= TITLE_LIMIT ? branded : (title ?? ""));
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [image ?? OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
