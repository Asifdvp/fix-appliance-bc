import { CONTACT, WARRANTY } from "@/constants";
import type { CoverageRegion, ServiceTown } from "@/types";

// Layout: Home section (2026-11-30) and the Service Area page (2026-11-30). Towns and coverage come from the owner
// (2026-12-23): 20 main towns, shown on the site and the Google Business Profile, and the full list of 61 places.

/**
 * The owner's 20 main towns, in the owner's order, with their USPS ZIP codes. Coordinates are town centres
 * (OpenStreetMap place nodes), never a street address. The Google Business Profile lists the same 20 towns.
 */
export const SERVICE_TOWNS: ServiceTown[] = [
  {
    name: "Reisterstown",
    county: "Baltimore County",
    zips: ["21136"],
    position: { lat: 39.4695, lng: -76.8294 },
    home: true,
  },
  { name: "Owings Mills", county: "Baltimore County", zips: ["21117"], position: { lat: 39.4042, lng: -76.7957 } },
  { name: "Pikesville", county: "Baltimore County", zips: ["21208"], position: { lat: 39.3852, lng: -76.708 } },
  { name: "Towson", county: "Baltimore County", zips: ["21204", "21286"], position: { lat: 39.3965, lng: -76.6148 } },
  { name: "Cockeysville", county: "Baltimore County", zips: ["21030"], position: { lat: 39.4838, lng: -76.6235 } },
  { name: "Lutherville", county: "Baltimore County", zips: ["21093"], position: { lat: 39.4212, lng: -76.6261 } },
  { name: "Timonium", county: "Baltimore County", zips: ["21093"], position: { lat: 39.4368, lng: -76.6187 } },
  {
    name: "Hunt Valley",
    county: "Baltimore County",
    zips: ["21030", "21031"],
    position: { lat: 39.4923, lng: -76.659 },
  },
  { name: "Parkville", county: "Baltimore County", zips: ["21234"], position: { lat: 39.3869, lng: -76.5509 } },
  { name: "Perry Hall", county: "Baltimore County", zips: ["21128"], position: { lat: 39.4042, lng: -76.4796 } },
  { name: "White Marsh", county: "Baltimore County", zips: ["21162"], position: { lat: 39.3837, lng: -76.4511 } },
  { name: "Catonsville", county: "Baltimore County", zips: ["21228"], position: { lat: 39.2721, lng: -76.7318 } },
  {
    name: "Westminster",
    county: "Carroll County",
    zips: ["21157", "21158"],
    position: { lat: 39.5752, lng: -76.9959 },
  },
  { name: "Eldersburg", county: "Carroll County", zips: ["21784"], position: { lat: 39.4037, lng: -76.9503 } },
  {
    name: "Columbia",
    county: "Howard County",
    zips: ["21044", "21045", "21046"],
    position: { lat: 39.2156, lng: -76.8582 },
  },
  {
    name: "Ellicott City",
    county: "Howard County",
    zips: ["21042", "21043"],
    position: { lat: 39.2673, lng: -76.7983 },
  },
  { name: "Bel Air", county: "Harford County", zips: ["21014", "21015"], position: { lat: 39.5355, lng: -76.349 } },
  { name: "Aberdeen", county: "Harford County", zips: ["21001"], position: { lat: 39.512, lng: -76.1643 } },
  { name: "Severna Park", county: "Anne Arundel County", zips: ["21146"], position: { lat: 39.0826, lng: -76.572 } },
  {
    name: "Annapolis",
    county: "Anne Arundel County",
    zips: ["21401", "21403", "21409"],
    position: { lat: 38.9786, lng: -76.4928 },
  },
];

/** The business's base (Reisterstown): distances on town pages and the address in the business schema. */
export const HOME_TOWN = SERVICE_TOWNS.find((town) => town.home) ?? SERVICE_TOWNS[0];

/**
 * Every place the owner covers (2026-12-23), grouped by county, in the owner's order. The site has no limit here,
 * unlike the Google Business Profile (20 areas), so this is the full list. A place gets its own page only with
 * real jobs there (spec 020).
 */
export const SERVICE_COVERAGE: CoverageRegion[] = [
  {
    region: "Baltimore County",
    places: [
      "Reisterstown",
      "Owings Mills",
      "Pikesville",
      "Randallstown",
      "Windsor Mill",
      "Woodlawn",
      "Catonsville",
      "Towson",
      "Lutherville",
      "Timonium",
      "Cockeysville",
      "Hunt Valley",
      "Sparks",
      "Phoenix",
      "Glyndon",
      "Upperco",
      "Hereford",
      "Parkville",
      "Perry Hall",
      "Nottingham",
      "White Marsh",
      "Middle River",
      "Essex",
      "Rosedale",
      "Dundalk",
      "Halethorpe",
      "Arbutus",
      "Kingsville",
    ],
  },
  { region: "Baltimore City", places: ["Baltimore"] },
  {
    region: "Carroll County",
    places: ["Westminster", "Finksburg", "Hampstead", "Manchester", "Sykesville", "Eldersburg"],
  },
  { region: "Howard County", places: ["Columbia", "Ellicott City", "Elkridge", "Marriottsville", "Woodstock"] },
  {
    region: "Harford County",
    places: [
      "Bel Air",
      "Fallston",
      "Forest Hill",
      "Joppa",
      "Abingdon",
      "Edgewood",
      "Aberdeen",
      "Havre de Grace",
      "Belcamp",
      "Churchville",
      "Jarrettsville",
    ],
  },
  {
    region: "Anne Arundel County",
    places: [
      "Annapolis",
      "Severna Park",
      "Pasadena",
      "Glen Burnie",
      "Arnold",
      "Millersville",
      "Crownsville",
      "Severn",
      "Odenton",
      "Hanover",
    ],
  },
];

/** True for one of the 20 main towns (bold in the coverage list). */
export const isMainTown = (place: string) => SERVICE_TOWNS.some((town) => town.name === place);

/** Home / Contact section beside the map. */
export const AREA_COPY = {
  intro:
    "We repair home appliances in the communities below and the towns around them; select one to find it on the map. Not sure if we cover your address? Give us a call.",
  /** Last item of the town list. */
  nearby: "And nearby areas",
  /** Map chip: the town only, never an address. */
  base: `Based in ${CONTACT.town}`,
  baseLinkHint: "open in Google Maps (new tab)",
  map: {
    label: "Map of our service area around Baltimore County, Maryland",
    showAll: "Show all towns",
    /** Map card of a town with its own page. */
    townLink: (town: string) => `See our ${town} repairs`,
    /** Map card of a town without a page. */
    book: "Book a repair",
    /** Screen readers: a town link in the list shows the town on the map instead of opening its page. */
    linkHint: "Shows the town on the map, with a link to its page.",
    /** Read out when a town is selected. */
    shown: (town: string, county: string) => `${town}, ${county}, shown on the map.`,
  },
} as const;

/** Service Area page (design: Service Area — desktop / mobile, 2026-11-30). */
export const SERVICE_AREA_PAGE = {
  meta: {
    title: "Appliance Repair Service Area in Maryland",
    description:
      "Appliance repair in Baltimore County, Baltimore City and nearby Carroll, Howard, Harford and Anne Arundel towns, from Reisterstown to Annapolis. Open 7 days.",
  },
  hero: {
    eyebrow: "Service area",
    title: "Appliance Repair Across Baltimore County & Central Maryland",
    lead: "We repair home appliances across Baltimore County, Baltimore City and nearby parts of Carroll, Harford, Howard and Anne Arundel counties. Find your town below, or request an appointment online any time.",
    trust: ["Locally Owned & Operated", "Open 7 Days a Week", "Upfront Repair Quotes", WARRANTY.title],
    imageAlt: "Front-load washer being repaired in a customer’s home",
  },
  towns: {
    eyebrow: "Communities we serve",
    title: "Find Appliance Repair Near You",
    description: `Our ${SERVICE_TOWNS.length} main towns. The full list of communities we cover, county by county, follows below.`,
  },
  coverage: {
    eyebrow: "Full coverage",
    title: "Every Community We Cover",
    description:
      "We repair appliances in all of these communities. Main towns are in bold; towns with their own page link to the real repairs we have done there.",
  },
  services: {
    eyebrow: "Available in every town",
    title: "Services Across Our Service Area",
    description: "We repair all nine appliance types in every community on this page.",
  },
  cta: {
    title: "Don’t See Your Town?",
    description: "We often help customers just outside these areas. Give us a call and we will check your address.",
  },
  faqTitle: "Service Area Questions",
} as const;

/** In-page anchor of a town card on the Service Area page (job pages link to it). */
export const townAnchor = (name: string) => `town-${name.toLowerCase().replace(/\s+/g, "-")}`;
