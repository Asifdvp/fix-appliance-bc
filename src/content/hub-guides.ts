import { HOURS } from "@/constants";
import type { ServiceGuideSection } from "@/types";

/** Long-form copy for the hub pages (/brands, /service-area, /blog), 2026-12-13. Facts only. */
export const BRANDS_GUIDE: ServiceGuideSection[] = [
  {
    heading: "Built-In and Everyday Brands",
    paragraphs: [
      "Built-in and premium appliances, such as Sub-Zero, Wolf, Thermador and Viking, are made to fit their cabinetry, so repairing them in place is almost always the better value than replacing them and the cabinetry around them.",
      "Everyday brands, such as Whirlpool, Samsung, LG, GE, Maytag, Frigidaire, KitchenAid, Amana and Kenmore, make up most of the appliances in local homes. Their common failures are well known, and the parts are widely available.",
    ],
  },
  {
    heading: "Brand Families Share Parts",
    paragraphs: ["Many brands are made by the same companies, which helps us find the right part quickly:"],
    list: [
      "Whirlpool also makes Maytag, KitchenAid and Amana, and owns InSinkErator",
      "Electrolux also makes Frigidaire",
      "Bosch and Thermador both belong to BSH",
      "Sub-Zero and Wolf come from the same family-owned company",
      "Kenmore appliances were built for Sears by makers including Whirlpool, LG and Frigidaire",
    ],
  },
  {
    heading: "Genuine OEM Parts for Every Brand",
    paragraphs: [
      `We use only genuine OEM parts from the appliance manufacturer, never aftermarket parts. We read the model and serial number first, so the part matches your exact appliance.`,
    ],
  },
];

export const AREA_GUIDE: ServiceGuideSection[] = [
  {
    heading: "How We Cover the Area",
    paragraphs: [
      `We are based in Reisterstown and work ${HOURS.long}, with same-day appointments when our schedule allows. Towns close to our base, such as Owings Mills and Pikesville, are among the quickest for us to reach.`,
      "Every visit follows the same steps wherever you live: we diagnose the problem, give you a clear quote before any work begins, and repair it with genuine OEM parts. If a part has to be ordered, we schedule a return visit to finish the job.",
    ],
  },
];

export const BLOG_GUIDE: ServiceGuideSection[] = [
  {
    heading: "How These Guides Are Written",
    paragraphs: [
      "Our guides draw on the repairs we do in local homes. Each one starts with what is safe to check yourself and explains what usually causes the problem, so you can tell a quick fix from a repair that needs a technician.",
      "Safety comes first in every guide: unplug the appliance or switch off its breaker before touching anything inside, never put your hand into a garbage disposal, and leave gas work to a trained technician. If you smell gas, leave the house and call your gas utility or 911 from outside.",
    ],
  },
];
