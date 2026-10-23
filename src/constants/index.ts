import type { NavLink } from "@/types";

export const SITE_NAME = "Fix Appliance";
export const SITE_REGION = "Baltimore County";
export const SITE_DESCRIPTION =
  "Fast, honest, and affordable appliance repair in Reisterstown, Owings Mills, and surrounding Baltimore County areas.";

/** TODO(BACKLOG): production domain — used later for canonical URLs, sitemap and JSON-LD. */
export const SITE_URL = "http://localhost:3000";

export const CONTACT = {
  phone: "(443) 707-6173",
  phoneHref: "tel:+14437076173",
  whatsappHref: "https://wa.me/14437076173",
  email: "info@fixappliance.com",
  emailHref: "mailto:info@fixappliance.com",
  town: "Reisterstown, MD",
} as const;

export const HOURS = {
  short: "Mon – Sun: 8AM – 8PM",
  long: "Mon – Sun: 8:00 AM – 8:00 PM",
} as const;

export const AREA_LINE = "Proudly Serving Baltimore County & Surrounding Areas";

export const RATING = {
  value: "5.0",
  count: "115+",
  source: "Google Reviews",
} as const;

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
} as const;

export const BOOK_HREF = "#book";

export const NAV_LINKS: NavLink[] = [
  { label: "Brands", href: ROUTES.brands },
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

/** TODO(BACKLOG): real profile URLs. */
export const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Google Business Profile", href: "#", icon: "google" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "YouTube", href: "#", icon: "youtube" },
  { label: "X", href: "#", icon: "x" },
] as const;

/** TODO(BACKLOG): link to the Google reviews page once the profile URL is known. */
export const REVIEWS_HREF = "#";
