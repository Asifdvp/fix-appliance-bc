import type { ApplianceProblems } from "@/types";

/**
 * Per-appliance labels for brand-page appliance cards and job badges (keyed by service slug).
 * Problem lists live on the service pages (`SERVICE_DETAILS`) and brand problems on each brand (`issues`), so no
 * generic problem line is repeated on brand pages.
 */
export const APPLIANCE_PROBLEMS: Record<string, ApplianceProblems> = {
  refrigerator: {
    label: "Refrigerators",
    singular: "Refrigerator",
  },
  icemaker: {
    label: "Ice Makers",
    singular: "Ice Maker",
  },
  washer: {
    label: "Washers",
    singular: "Washer",
  },
  dryer: {
    label: "Dryers",
    singular: "Dryer",
  },
  dishwasher: {
    label: "Dishwashers",
    singular: "Dishwasher",
  },
  range: {
    label: "Ranges",
    singular: "Range",
  },
  oven: {
    label: "Ovens",
    singular: "Oven",
  },
  cooktop: {
    label: "Cooktops",
    singular: "Cooktop",
  },
  disposal: {
    label: "Garbage Disposals",
    singular: "Garbage Disposal",
  },
};
