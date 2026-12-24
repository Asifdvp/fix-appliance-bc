import type { ApplianceProblems } from "@/types";

/**
 * Per-appliance labels and the headline issue for brand-page appliance cards and job badges (keyed by service slug).
 * The detailed problem lists live on the service pages (`SERVICE_DETAILS`), so they are not repeated on brand pages.
 */
export const APPLIANCE_PROBLEMS: Record<string, ApplianceProblems> = {
  refrigerator: {
    label: "Refrigerators",
    singular: "Refrigerator",
    issue: "Not Cooling",
    issueDetail: "Warm cabinet, frost build-up or a compressor that runs nonstop.",
  },
  icemaker: {
    label: "Ice Makers",
    singular: "Ice Maker",
    issue: "Ice Maker Not Filling",
    issueDetail: "Frozen fill tube, a failed inlet valve or a jammed ejector.",
  },
  washer: {
    label: "Washers",
    singular: "Washer",
    issue: "Not Spinning or Draining",
    issueDetail: "Clogged pump filter, worn belt or a failed door lock.",
  },
  dryer: {
    label: "Dryers",
    singular: "Dryer",
    issue: "No Heat",
    issueDetail: "Burnt heating element, blown thermal fuse or a blocked vent.",
  },
  dishwasher: {
    label: "Dishwashers",
    singular: "Dishwasher",
    issue: "Leaking or Not Draining",
    issueDetail: "Worn door gasket, split drain hose or a clogged filter.",
  },
  range: {
    label: "Ranges",
    singular: "Range",
    issue: "Burner or Oven Not Heating",
    issueDetail: "Worn igniter, failed bake element or a faulty control.",
  },
  oven: {
    label: "Ovens",
    singular: "Oven",
    issue: "Uneven or No Heat",
    issueDetail: "Failed bake element, igniter or temperature sensor.",
  },
  cooktop: {
    label: "Cooktops",
    singular: "Cooktop",
    issue: "Burner Won’t Light",
    issueDetail: "Clicking igniter, spark module fault or clogged burner ports.",
  },
  disposal: {
    label: "Garbage Disposals",
    singular: "Garbage Disposal",
    issue: "Humming or Jammed",
    issueDetail: "Lodged object, tripped overload or worn bearings.",
  },
};
