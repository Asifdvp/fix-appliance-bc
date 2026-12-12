import type { Brand, BrandProfile } from "@/types";
import { JOB_LOG } from "./jobs";

/** Manufacturer marks — never recolour (design system: assets/Brands). */
export const BRANDS: Brand[] = [
  { name: "GE", logo: "/images/brands/ge.png", width: 44, height: 42, displayHeight: 28 },
  { name: "Bosch", logo: "/images/brands/bosch.png", width: 152, height: 34, displayHeight: 22 },
  { name: "Electrolux", logo: "/images/brands/electrolux.png", width: 175, height: 40, displayHeight: 22 },
  { name: "Amana", logo: "/images/brands/amana.png", width: 165, height: 21, displayHeight: 16 },
  { name: "Whirlpool", logo: "/images/brands/whirlpool.png", width: 121, height: 40, displayHeight: 26 },
  { name: "Sub-Zero", logo: "/images/brands/sub-zero.png", width: 188, height: 40, displayHeight: 20 },
];

const logo = (name: string) => BRANDS.find((b) => b.name === name);

type ProfileInput = Omit<BrandProfile, "logo">;

const PROFILES: ProfileInput[] = [
  {
    slug: "sub-zero",
    name: "Sub-Zero",
    tier: "built-in",
    products: "Refrigerators · Freezers · Ice makers · Wine storage",
    appliances: ["refrigerator", "icemaker"],
    lead: "Built-in Sub-Zero refrigeration uses sealed systems that need certified, careful service. We handle it in your kitchen without pulling the unit out of the cabinetry.",
  },
  {
    slug: "thermador",
    name: "Thermador",
    tier: "built-in",
    products: "Ranges · Wall ovens · Cooktops · Refrigerators",
    appliances: ["range", "oven", "cooktop", "refrigerator"],
    lead: "From star burners to wall ovens, we diagnose Thermador cooking and refrigeration problems and carry the parts we use most.",
  },
  {
    slug: "bosch",
    name: "Bosch",
    tier: "built-in",
    products: "Dishwashers · Ranges · Cooktops · Washers",
    appliances: ["dishwasher", "range", "cooktop", "washer"],
    lead: "Bosch dishwashers are our most common built-in repair. We fix leaks, drain faults and drying problems, often on the first visit.",
  },
  {
    slug: "wolf",
    name: "Wolf",
    tier: "built-in",
    products: "Ranges · Wall ovens · Cooktops",
    appliances: ["range", "oven", "cooktop"],
    lead: "Wolf ranges, wall ovens and cooktops serviced with experience in professional-style gas and dual-fuel cooking.",
  },
  {
    slug: "viking",
    name: "Viking",
    tier: "built-in",
    products: "Ranges · Refrigerators · Dishwashers",
    appliances: ["range", "refrigerator", "dishwasher"],
    lead: "Viking ranges, refrigerators and dishwashers diagnosed and repaired with an upfront written quote.",
  },
  {
    slug: "miele",
    name: "Miele",
    tier: "built-in",
    products: "Dishwashers · Washers · Dryers · Ovens",
    appliances: ["dishwasher", "washer", "dryer", "oven"],
    lead: "European-built Miele dishwashers and laundry need precise diagnosis. We confirm parts before we start the repair.",
  },
  {
    slug: "whirlpool",
    name: "Whirlpool",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Dishwashers",
    appliances: ["refrigerator", "washer", "dryer", "dishwasher"],
    lead: "Whirlpool is the brand we see most in Baltimore County homes. We carry common Whirlpool parts, so many repairs can be finished on the first visit.",
  },
  {
    slug: "samsung",
    name: "Samsung",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Ranges",
    appliances: ["refrigerator", "washer", "dryer", "range"],
    lead: "Samsung ice makers, front-load washers and dryers are frequent calls. We read the error code, find the cause and fix it.",
  },
  {
    slug: "lg",
    name: "LG",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Dishwashers",
    appliances: ["refrigerator", "washer", "dryer", "dishwasher"],
    lead: "LG refrigerators, washers and dryers repaired in your home, with a clear quote before any work begins.",
  },
  {
    slug: "ge",
    name: "GE",
    tier: "everyday",
    products: "Refrigerators · Washers · Ranges · Dishwashers",
    // Washer added 2026-12-12: real GE front-load washer job (ge-washer-leaking-door-seal); "ge washer repair" ≈ 110/mo.
    appliances: ["refrigerator", "washer", "range", "cooktop", "dishwasher"],
    lead: "GE refrigerators, washers, ranges, cooktops and dishwashers repaired with upfront pricing.",
  },
  {
    slug: "electrolux",
    name: "Electrolux",
    tier: "everyday",
    products: "Dryers · Washers · Refrigerators · Ranges",
    appliances: ["dryer", "washer", "refrigerator", "range"],
    lead: "Electrolux laundry and kitchen appliances diagnosed carefully and repaired with genuine OEM parts.",
  },
  {
    slug: "kitchenaid",
    name: "KitchenAid",
    tier: "everyday",
    products: "Dishwashers · Refrigerators · Ranges",
    appliances: ["dishwasher", "refrigerator", "range"],
    lead: "KitchenAid dishwashers, refrigerators and ranges diagnosed carefully and repaired with a clear quote.",
  },
  {
    slug: "maytag",
    name: "Maytag",
    tier: "everyday",
    products: "Washers · Dryers · Dishwashers",
    appliances: ["washer", "dryer", "dishwasher"],
    lead: "Maytag washers and dryers are built to last, and the right part usually brings them back. We carry the common ones.",
  },
  {
    slug: "frigidaire",
    name: "Frigidaire",
    tier: "everyday",
    products: "Refrigerators · Ranges · Ice makers",
    appliances: ["refrigerator", "range", "icemaker"],
    lead: "Frigidaire refrigerators, ranges and ice makers repaired with an honest diagnosis and a written quote.",
  },
  {
    slug: "amana",
    name: "Amana",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers",
    appliances: ["refrigerator", "washer", "dryer"],
    lead: "Amana refrigerators, washers and dryers repaired with an honest diagnosis and a clear quote.",
  },
  {
    slug: "insinkerator",
    name: "InSinkErator",
    tier: "everyday",
    products: "Garbage disposals",
    appliances: ["disposal"],
    lead: "Jammed, humming or leaking InSinkErator disposals cleared, repaired or replaced, often in under an hour.",
  },
];

/** Every brand with a page, in design order (built-in first). */
export const BRAND_PROFILES: BrandProfile[] = PROFILES.map((p) => ({ ...p, logo: logo(p.name) }));

export const getBrand = (slug?: string) => (slug ? BRAND_PROFILES.find((b) => b.slug === slug) : undefined);

export const getBrandJobs = (slug: string) => JOB_LOG.filter((job) => job.brand === slug);
