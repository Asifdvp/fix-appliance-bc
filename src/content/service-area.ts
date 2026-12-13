import { CONTACT, WARRANTY } from "@/constants";
import type { ServiceTown } from "@/types";

// Layout: Home section (2026-11-30) and the Service Area page (2026-11-30). The town list stays the client's
// (brief, 2026-10-30); the exports' sample towns (Randallstown, Catonsville, …) and their facts are not used.

/**
 * Priority communities (client brief, 2026-10-30) with their USPS ZIP codes. Coordinates are town centres
 * (OpenStreetMap), never a street address: the business may be listed as a service-area business.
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
  {
    name: "Westminster",
    county: "Carroll County",
    zips: ["21157", "21158"],
    position: { lat: 39.5752, lng: -76.9959 },
  },
  { name: "Towson", county: "Baltimore County", zips: ["21204", "21286"], position: { lat: 39.3965, lng: -76.6148 } },
  { name: "Cockeysville", county: "Baltimore County", zips: ["21030"], position: { lat: 39.4838, lng: -76.6235 } },
  { name: "Parkville", county: "Baltimore County", zips: ["21234"], position: { lat: 39.3869, lng: -76.5509 } },
  { name: "White Marsh", county: "Baltimore County", zips: ["21162"], position: { lat: 39.3837, lng: -76.4511 } },
  { name: "Severna Park", county: "Anne Arundel County", zips: ["21146"], position: { lat: 39.0826, lng: -76.572 } },
];

/** Home / Contact section beside the map. */
export const AREA_COPY = {
  intro:
    "Based in Reisterstown, we repair home appliances in the communities below and the towns around them. Not sure if we cover your address? Give us a call.",
  /** Last item of the town list. */
  nearby: "And nearby areas",
  /** Map chip: the town only, never an address. */
  base: `Based in ${CONTACT.town}`,
  baseLinkHint: "open in Google Maps (new tab)",
  mapTitle: "Map of our service area around Baltimore County, Maryland",
} as const;

/**
 * Keyless Google embed, used until a Maps JavaScript API key and Map ID are configured (or if the key is rejected).
 * Centred between the towns instead of the design's "Baltimore County" query, which adds a large place card.
 */
export const AREA_EMBED_SRC = "https://maps.google.com/maps?ll=39.33,-76.72&z=10&t=m&output=embed";

/** Service Area page (design: Service Area — desktop / mobile, 2026-11-30). */
export const SERVICE_AREA_PAGE = {
  meta: {
    /** The layout template appends " | Fix Appliance Baltimore County" (62 characters in all). */
    title: "Appliance Repair Service Area",
    description:
      "Appliance repair in Reisterstown, Owings Mills, Pikesville, Towson, Westminster and nearby towns in Baltimore, Carroll and Anne Arundel counties. Open 7 days.",
  },
  hero: {
    eyebrow: "Service area",
    title: "Appliance Repair Across Baltimore County",
    lead: "Based in Reisterstown, we repair home appliances in communities across Baltimore, Carroll, Harford, Howard and Anne Arundel counties. Request an appointment online any time, or call us 7 AM – 9 PM Monday to Saturday and 8 AM – 8 PM on Sunday.",
    trust: ["Locally Owned & Operated", "Open 7 Days a Week", "Upfront Repair Quotes", WARRANTY.title],
    imageAlt: "Front-load washer being repaired in a customer’s home",
  },
  towns: {
    eyebrow: "Communities we serve",
    title: "Find Appliance Repair Near You",
    description:
      "The towns below are our regular service area. If yours is not listed, give us a call. We often cover nearby communities too.",
    /** Same hours as `HOURS`, in the card's wording. */
    hours: "Open 7 days · Mon–Sat 7AM–9PM · Sun 8AM–8PM",
  },
  services: {
    eyebrow: "Available in every town",
    title: "Services Across Our Service Area",
    description: "Every appliance we repair is covered in every community we serve.",
  },
  cta: {
    title: "Don’t See Your Town?",
    description:
      "We often help customers just outside these areas. Call us with your address and we will tell you honestly whether we can schedule a visit.",
  },
  faqTitle: "Service Area Questions",
} as const;

/** One line under the town name on the desktop card. */
export const townNote = ({ name, home }: ServiceTown) =>
  home
    ? `Our home base. Appliance repair for homes in ${name}.`
    : `Appliance repair for homes in ${name} and the surrounding neighborhoods.`;

/** In-page anchor of a town card on the Service Area page (job pages link to it). */
export const townAnchor = (name: string) => `town-${name.toLowerCase().replace(/\s+/g, "-")}`;
