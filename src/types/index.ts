import type { ComponentType, SVGProps } from "react";
import type { SERVICE_COUNTIES } from "@/constants";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type NavLink = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  /** Card title, e.g. "Refrigerators" */
  name: string;
  /** Menu / link label, e.g. "Refrigerator Repair" */
  repairLabel: string;
  /** Word used in "View … Service", e.g. "Oven" */
  shortName: string;
  /** Short label used by the booking chips, e.g. "Refrigerator" */
  bookingLabel: string;
  models: string;
  symptoms: [string, string, string];
  cta: string;
  image: string;
  imageAlt: string;
  icon: IconComponent;
};

export type Brand = {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** Rendered logo height in px */
  displayHeight: number;
};

/** "built-in" = luxury/built-in lines, "everyday" = mainstream brands (design tiers). */
export type BrandTier = "built-in" | "everyday";

export type BrandProfile = {
  slug: string;
  name: string;
  tier: BrandTier;
  /** Card line, e.g. "Refrigerators · Washers · Dryers" */
  products: string;
  /** Service slugs this brand page links to, in display order */
  appliances: string[];
  lead: string;
  /** Unique copy for the brand page (spec 021): what the brand is and what we have seen on real jobs. */
  about: string;
  /**
   * Problems typical of this brand, in our words. `service` links the card to that appliance's service page; the
   * card for the `focus` appliance comes first and carries it, so the page backs up its title (2026-12-27).
   */
  issues: { title: string; text: string; service?: string }[];
  /** Extra paragraphs under the problems: models, repair or replace, what to check (optional). */
  more?: string[];
  /** Meta description, 110–158 characters. */
  description: string;
  /**
   * The appliance in the page's primary keyword (SEO plan, 2026-12-23), e.g. "Washer" for "maytag washer repair".
   * The title is that keyword ("Maytag Washer Repair in Baltimore County", `brandTitle`); the H1 widens it to the
   * whole brand ("Maytag Washer & Appliance Repair in Baltimore County", `brandHeading`).
   */
  focus?: string;
  /** Title and H1 when the `brandHeading` pattern does not fit the brand (combined or single-product brands). */
  headline?: string;
  /** Per-appliance brand name on a combined page, e.g. Wolf for ranges on "Sub-Zero & Wolf". */
  applianceBrand?: Partial<Record<string, string>>;
  logo?: Brand;
};

/** Labels of an appliance line on brand-page cards and job badges. */
export type ApplianceProblems = {
  /** Plural label, e.g. "Ovens & Ranges" */
  label: string;
  /** Singular badge label, e.g. "Oven & Range" */
  singular: string;
};

export type JobPhotoTag = "Before" | "During" | "After" | "Old Part" | "New Part";

export type JobPhoto = { src: string; tag: JobPhotoTag; caption?: string };

/** Technician / author (About team, blog bylines, job pages). */
export type Technician = { name: string; role: string };

/**
 * A finished job: card fields plus the notes shown on its detail page. Optional facts (brand, date, time on site,
 * visit, warranty) are hidden wherever the client has not supplied them.
 */
export type JobLogEntry = {
  slug: string;
  /** Card title and `h1` base (the page appends the town) */
  title: string;
  /** Service slug */
  appliance: string;
  /** Brand slug */
  brand?: string;
  town: string;
  date?: string;
  /** One-line card teaser */
  symptom: string;
  /** Hero lead and meta description (≤ 160 characters) */
  summary: string;
  /** Appliance type, e.g. "French-door refrigerator" */
  model: string;
  timeOnSite?: string;
  visit?: "Same-day" | "Next-day";
  /** e.g. "180-day" or "1-year" */
  warranty?: string;
  technician: Technician;
  problem: string;
  diagnosis: string;
  repair: string;
  parts: string[];
  /** Homeowner advice shown under the repair steps */
  tip?: string;
  /** Wide photo for cards and the hero */
  cover: string;
  /** Every photo, cover included, in story order */
  photos: JobPhoto[];
};

/** Appliance chip on the Recent Jobs page; groups service slugs. */
export type JobFilter = { id: string; label: string; appliances: string[] };

export type Review = {
  quote: string;
  /** The name as shown on Google. */
  author: string;
  /** Where the review was left, e.g. "Google review" (Google does not show the reviewer's town). */
  source: string;
};

export type Tone = "blue" | "amber" | "green";

export type Step = {
  label: string;
  title: string;
  description: string;
  tag: string;
  tone: Tone;
  icon: IconComponent;
};

export type Perk = {
  title: string;
  description: string;
  icon: IconComponent;
};

export type PostCategory = "Maintenance checklist" | "Troubleshooting" | "Homeowner tips";

export type Post = {
  slug: string;
  /** Known categories get their design colour; others use the brand tone. */
  category: PostCategory | (string & {});
  cover: string;
  coverAlt: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type LatLng = { lat: number; lng: number };

export type County = (typeof SERVICE_COUNTIES)[number];

/** A community we serve: county and USPS ZIP codes for the Service Area page, town-centre coordinates for the map. */
export type ServiceTown = {
  name: string;
  county: County;
  zips: string[];
  position: LatLng;
  /** The town we are based in (larger map pin, "Our home base"). */
  home?: true;
};

/**
 * A main town as the service area map shows it. Built on the server from the town data, so the map's client code gets
 * only what it draws, not the job log behind the facts.
 */
export type MapTown = Pick<ServiceTown, "name" | "county" | "position" | "home"> & {
  /** "About 9 miles from our base in Reisterstown." or "Our home base." */
  note: string;
  /** "3 repairs on this site", when the town has published jobs. */
  jobs?: string;
  /** The town's own page, when it has one. */
  href?: string;
};

/** Baltimore City is an independent city (a county equivalent in Maryland), so it is grouped beside the counties. */
export type ServiceRegion = County | "Baltimore City";

/** The places we cover in one county (or Baltimore City), in the owner's order. */
export type CoverageRegion = { region: ServiceRegion; places: string[] };

/** A town with its own page under /service-area (spec 020). */
export type TownPage = {
  slug: string;
  /** Matches `ServiceTown.name`. */
  town: string;
  /** Hero lead: names the real jobs done in this town. */
  lead: string;
  /** Meta description, 110–158 characters. */
  description: string;
  /** Long-form copy from the real jobs in this town (spec 020, expanded 2026-12-13). */
  sections: ServiceGuideSection[];
  /** Questions only this town gets, after the generated ones (spec 024). */
  faqs?: FaqItem[];
};

export type ServiceProblem = { title: string; description: string };

export type ServiceDetail = {
  /** Display name used in headings, e.g. "Oven & Range" */
  name: string;
  aboutTitle: string;
  intro: [string, string];
  types: string[];
  problems: ServiceProblem[];
};

/** One block of long-form copy on a service page (`src/content/service-guides.ts`). */
export type ServiceGuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** A follow-up link under the block, to the page that explains its topic in full (e.g. pricing, warranty). */
  link?: { href: string; label: string };
};

export type BlogAuthor = Technician;

/** A full blog post (listing + article). Extends the teaser fields used by `PostCard`. */
export type BlogPost = Post & {
  /** The appliance the guide is about; left out for guides that cover every appliance (repair or replace). */
  appliance?: { slug: string; name: string };
  /** Shorter search title when the headline runs past ~60 characters. */
  seoTitle?: string;
  author: BlogAuthor;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  tip?: string;
};

export type LegalSection = { heading: string; paragraphs: string[]; list?: string[] };

/** Google rating as the site shows it: value "5.0", count "192" (`getGoogleRating`, fallback `RATING`). */
export type GoogleRating = { value: string; count: string; source: string };

/** What the form endpoints (`FORM_ENDPOINTS`) answer. */
export type SubmitResult = { ok: true } | { ok: false; error: string };

export type LegalDocument = { title: string; updated: string; intro: string; sections: LegalSection[] };

/** A submitted form as the owner receives it, before a channel (Telegram, email) gives it its format. */
export type FormNotice = {
  title: string;
  /** Email subject. It names the customer so Gmail does not fold separate requests into one conversation. */
  subject: string;
  /** What the customer typed as their email; used for Reply only when it is an address. */
  replyTo: string;
  /** Empty values are left out. */
  rows: ReadonlyArray<readonly [label: string, value: string]>;
};
