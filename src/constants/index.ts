import type { GoogleRating, NavLink } from "@/types";

export const SITE_NAME = "Fix Appliance Baltimore County";
/** Two-line wordmark beside the logo (footer). */
export const WORDMARK = { name: "Fix Appliance", region: "Baltimore County" } as const;
export const SITE_REGION = "Baltimore County";
export const SITE_DESCRIPTION =
  "Locally owned appliance repair in Reisterstown, Owings Mills and nearby Maryland communities. Honest diagnosis, upfront quotes and same-day appointments when available.";

/**
 * Production origin for canonical URLs, the sitemap, Open Graph and JSON-LD (no trailing slash).
 * `NEXT_PUBLIC_SITE_URL` overrides it for a staging host; it is read at build time.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fixappliancebc.com").replace(/\/+$/, "");

/** Absolute URL for a site path, e.g. `absoluteUrl("/services/washer")`. */
export const absoluteUrl = (path = "/") => `${SITE_URL}${path === "/" ? "/" : path}`;

/** Street address as shown on the Google Business Profile (2026-12-23). */
const ADDRESS = { street: "20 Marsham Ct", town: "Reisterstown, MD", zip: "21136" } as const;

export const CONTACT = {
  phone: "(443) 707-6173",
  phoneHref: "tel:+14437076173",
  whatsappHref: "https://wa.me/14437076173",
  // TODO(BACKLOG): add email / emailHref once the company confirms an active address.
  town: ADDRESS.town,
  townLong: "Reisterstown, Maryland",
  // Shown until the owner decides whether the profile stays a storefront or becomes a service-area business with a
  // hidden address (BACKLOG).
  street: ADDRESS.street,
  zip: ADDRESS.zip,
  address: `${ADDRESS.street}, ${ADDRESS.town} ${ADDRESS.zip}`,
} as const;

/** Business hours, confirmed by the owner (2026-12-12) and matching the Google Business Profile. */
export const HOURS = {
  short: "Mon–Sat 7AM–9PM · Sun 8AM–8PM",
  long: "Mon – Sat: 7:00 AM – 9:00 PM, Sun: 8:00 AM – 8:00 PM",
} as const;

/** Top bar (short) and service-area heading (full county list). */
export const AREA_SHORT = "Proudly Serving Baltimore County & Surrounding Counties";
export const AREA_LINE =
  "Proudly Serving Baltimore City and Baltimore, Carroll, Harford, Howard & Anne Arundel Counties";

/** Counties we serve (client brief, 2026-10-30). */
export const SERVICE_COUNTIES = [
  "Baltimore County",
  "Carroll County",
  "Harford County",
  "Howard County",
  "Anne Arundel County",
] as const;

/**
 * One warranty statement for the whole site: 180 days standard, 1 year on selected repairs (owner, 2026-12-12).
 * What it covers, what it does not and how fast claims are handled come from the client's review (2026-12-23).
 * `exclusions` are noun phrases so they read both as a list (Terms) and in a sentence (FAQ).
 */
const WARRANTY_RESPONSE_DAYS = 3;

export const WARRANTY = {
  title: "180-Day & 1-Year Warranty",
  short: "180 days standard, 1 year on selected repairs",
  terms:
    "Our standard warranty is 180 days, and selected repairs come with a 1-year warranty. Any repair covered under our warranty is performed at no additional charge. Your exact coverage is listed on your invoice.",
  covers: "The warranty covers the parts we install and the work we perform.",
  exclusions: [
    "later failures that are not related to the original repair",
    "recurring blockages after a clog removal",
    "damage from misuse, power surges, water supply problems or work by others",
  ],
  response: `We address warranty requests within ${WARRANTY_RESPONSE_DAYS} business days.`,
  responseTitle: `Response in ${WARRANTY_RESPONSE_DAYS} Business Days`,
} as const;

/** Parts policy (owner, 2026-12-12): genuine OEM parts only, never aftermarket; none supplied by the customer. */
export const PARTS = {
  title: "Genuine OEM Parts",
  terms: "We use only genuine OEM parts from the appliance manufacturer. We never use aftermarket parts.",
  customerParts: "We do not install replacement parts supplied by the customer.",
} as const;

/** Service call / diagnostic fee — fully applied toward the repair when the customer approves it. */
export const DIAGNOSTIC_FEE = "$79";

/** The client's wording for the fee policy (2026-11-08). */
export const FEE_POLICY = `${DIAGNOSTIC_FEE} Service Call Fee — Fully Credited Toward Your Repair When Approved`;

/** The fee in full (client review, 2026-12-23): credited when the repair is approved, otherwise the only charge. */
export const FEE_TERMS = `Our service call and diagnostic fee is ${DIAGNOSTIC_FEE}. If you approve the repair, it is fully credited toward the total repair cost. If you decide not to go ahead, only the ${DIAGNOSTIC_FEE} fee is due.`;

/** Safety guidance for a suspected gas leak — never treated as a regular booking. */
export const GAS_LEAK_NOTICE =
  "Smell gas? Leave the home right away and call your gas utility or 911 from outside. Do not use light switches, phones or appliances near the leak.";

/**
 * Google rating as last checked (SerpApi, 2026-12-24). Pages show the live figures from
 * `getGoogleRating` (SerpApi, refreshed daily); these are the fallback when SERPAPI_API_KEY is not set or the
 * request fails, so update them now and then.
 */
export const RATING: GoogleRating = {
  value: "5.0",
  count: "193",
  source: "Google Reviews",
};

/** Final routes of the site; inner pages are built in later features. */
export const ROUTES = {
  home: "/",
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  brands: "/brands",
  brand: (slug: string) => `/brands/${slug}`,
  about: "/about",
  jobs: "/jobs",
  job: (slug: string) => `/jobs/${slug}`,
  blog: "/blog",
  post: (slug: string) => `/blog/${slug}`,
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
  warranty: "/warranty",
  cost: "/appliance-repair-cost",
  area: "/service-area",
  town: (slug: string) => `/service-area/${slug}`,
} as const;

export const BOOK_HREF = "#book";

/** The site's form endpoints (spec 026). Both deliver to the owner's Telegram chat and email. */
export const FORM_ENDPOINTS = { booking: "/api/book", feedback: "/api/feedback" } as const;

/** Sender of the form emails (spec 034). The domain is verified in Resend; nobody reads replies to this address. */
export const EMAIL_FROM = "Fix Appliance Website <requests@fixappliancebc.com>";

/** A field people never see; a form that arrives with it filled was sent by a bot (spec 026). */
export const HONEYPOT_FIELD = "leave_empty";

/** Photos a customer can attach to a booking request (spec 026). They are resized in the browser before upload. */
export const BOOKING_PHOTOS = {
  max: 3,
  /** Longest side after resizing, in pixels: enough to read a model sticker or an error code. */
  maxSide: 1600,
  /**
   * Largest photo the browser adds and the server forwards, in bytes. A photo resized to 1600px is usually well under
   * 1 MB, so this only stops originals the browser could not shrink.
   */
  maxBytes: 3 * 1024 * 1024,
  /**
   * Formats the server forwards. The browser re-encodes what it can decode to JPEG; anything it cannot (HEIC outside
   * Safari, for example) is counted as not accepted instead of risking the whole photo album.
   */
  types: ["image/jpeg", "image/png", "image/webp"],
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Brands", href: ROUTES.brands },
  { label: "Service Area", href: ROUTES.area },
  { label: "About", href: ROUTES.about },
  { label: "Recent Jobs", href: ROUTES.jobs },
  { label: "Blog", href: ROUTES.blog },
  { label: "Contact", href: ROUTES.contact },
];

export const MOBILE_NAV_LINKS: NavLink[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Services", href: ROUTES.services },
  ...NAV_LINKS,
];

/** Google Business Profile CID (customer id) from the verified profile (2026-12-12). */
export const GOOGLE_PLACE_CID = "10201028121961268188";

/** Google Business Profile reviews URL. While empty, "View All Reviews" links are hidden. */
export const REVIEWS_HREF = `https://maps.google.com/maps?cid=${GOOGLE_PLACE_CID}`;

/** Google Business Profile on Google Maps. */
export const GOOGLE_PROFILE_HREF = `https://maps.google.com/maps?cid=${GOOGLE_PLACE_CID}`;

/**
 * Official profiles of the business, used as `sameAs` in the LocalBusiness JSON-LD.
 * Taken from the Google Business Profile links (2026-12-12). Add Yelp / BBB once their exact URLs are confirmed.
 */
export const SAME_AS = [
  GOOGLE_PROFILE_HREF,
  "https://www.facebook.com/FixApplianceBaltimoreCounty",
  "https://www.instagram.com/fix_appliance",
  "https://www.youtube.com/@fixappliancebaltimorecounty",
  "https://www.tiktok.com/@fixappliancebc",
] as const;
export const MAPS_HREF =
  GOOGLE_PROFILE_HREF ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE_NAME}, ${CONTACT.town}`)}`;
