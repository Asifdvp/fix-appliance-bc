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
    appliances: ["oven", "cooktop", "refrigerator", "dishwasher"],
    lead: "From star burners to wall ovens, we diagnose Thermador cooking and refrigeration problems and carry the parts we use most.",
  },
  {
    slug: "bosch",
    name: "Bosch",
    tier: "built-in",
    products: "Dishwashers · Ranges · Cooktops · Washers",
    appliances: ["dishwasher", "oven", "cooktop", "washer"],
    lead: "Bosch dishwashers are our most common built-in repair. We fix leaks, drain faults and drying problems, usually on the first visit.",
  },
  {
    slug: "wolf",
    name: "Wolf",
    tier: "built-in",
    products: "Ranges · Wall ovens · Cooktops · Microwaves",
    appliances: ["oven", "cooktop", "microwave"],
    lead: "Wolf ranges, wall ovens and cooktops serviced by technicians trained on professional-style gas and dual-fuel cooking.",
  },
  {
    slug: "viking",
    name: "Viking",
    tier: "built-in",
    products: "Ranges · Refrigerators · Dishwashers",
    appliances: ["oven", "refrigerator", "dishwasher"],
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
    lead: "Whirlpool is the brand we see most in Baltimore County homes. Our vans carry common Whirlpool parts, so most repairs are finished the same day.",
  },
  {
    slug: "samsung",
    name: "Samsung",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Ranges",
    appliances: ["refrigerator", "washer", "dryer", "oven"],
    lead: "Samsung ice makers, front-load washers and dryers are frequent calls. We read the error code, find the cause and fix it.",
  },
  {
    slug: "lg",
    name: "LG",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Dishwashers",
    appliances: ["refrigerator", "washer", "dryer", "dishwasher"],
    lead: "LG refrigerators, washers and dryers repaired by technicians who work on them every week.",
  },
  {
    slug: "ge",
    name: "GE",
    tier: "everyday",
    products: "Ranges · Cooktops · Refrigerators · Microwaves",
    appliances: ["oven", "cooktop", "refrigerator", "microwave"],
    lead: "GE ranges, cooktops, refrigerators and over-the-range microwaves repaired with upfront pricing.",
  },
  {
    slug: "electrolux",
    name: "Electrolux",
    tier: "everyday",
    products: "Dryers · Washers · Refrigerators · Ranges",
    appliances: ["dryer", "washer", "refrigerator", "oven"],
    lead: "Electrolux laundry and kitchen appliances diagnosed on the first visit and repaired with quality parts.",
  },
  {
    slug: "kitchenaid",
    name: "KitchenAid",
    tier: "everyday",
    products: "Dishwashers · Refrigerators · Ranges",
    appliances: ["dishwasher", "refrigerator", "oven"],
    lead: "KitchenAid dishwashers, refrigerators and ranges repaired by factory-trained technicians.",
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
    appliances: ["refrigerator", "oven", "icemaker"],
    lead: "Frigidaire refrigerators, ranges and ice makers repaired with an honest diagnosis and a written quote.",
  },
  {
    slug: "amana",
    name: "Amana",
    tier: "everyday",
    products: "Microwaves · Refrigerators · Washers",
    appliances: ["microwave", "refrigerator", "washer"],
    lead: "Amana microwaves, refrigerators and washers repaired quickly and affordably.",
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

export const getBrand = (slug: string) => BRAND_PROFILES.find((b) => b.slug === slug);

export const getBrandJobs = (slug: string) => JOB_LOG.filter((job) => job.brand === slug);
