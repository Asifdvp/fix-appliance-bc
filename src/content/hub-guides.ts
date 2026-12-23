import { DIAGNOSTIC_FEE, HOURS } from "@/constants";
import { joinList } from "@/shared/lib/utils";
import type { ServiceGuideSection } from "@/types";
import { TOWN_PAGES } from "./town-pages";

/** Long-form copy for the hub pages (/brands, /service-area, /blog), 2026-12-13. Facts only. */
export const BRANDS_GUIDE: ServiceGuideSection[] = [
  {
    heading: "Built-In and Everyday Brands",
    paragraphs: [
      "Built-in and premium appliances, such as Sub-Zero, Wolf, Thermador and Viking, are made to fit their cabinetry, so repairing them in place is almost always the better value. Many of these repairs involve sealed refrigeration systems or gas ignition, which we handle under our EPA 608 certification.",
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
      `We use only genuine OEM parts from the appliance manufacturer, never aftermarket parts. We read the model and serial number first, so the part matches your exact appliance. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead with it.`,
    ],
  },
];

export const AREA_GUIDE: ServiceGuideSection[] = [
  {
    heading: "How We Cover the Area",
    paragraphs: [
      `We are based in Reisterstown and work ${HOURS.long}. Requests can be made online at any time, and same-day appointments are available when our schedule allows. Towns close to our base, such as Owings Mills and Pikesville, are among the quickest for us to reach, and we cover the rest of Baltimore County, Baltimore City and nearby parts of Carroll, Harford, Howard and Anne Arundel counties as well.`,
      "Every visit follows the same steps wherever you live: we diagnose the problem, give you a clear quote before any work begins, and repair it with genuine OEM parts. If a part has to be ordered, we schedule a return visit to finish the job.",
    ],
  },
  {
    heading: "Towns With Their Own Page",
    paragraphs: [
      `${joinList(TOWN_PAGES.map((page) => page.town))} each have their own page with the real repairs we have done there, the appliances we see most and the ZIP codes we cover. Open a town card above to see it. The other towns link straight to booking, and the full list of communities we cover is grouped by county above.`,
    ],
  },
];

export const BLOG_GUIDE: ServiceGuideSection[] = [
  {
    heading: "How These Guides Are Written",
    paragraphs: [
      "Every guide here is based on real repairs in local homes. Each one starts with what is safe to check yourself, explains what usually causes the problem and shows examples from our own jobs, so you can tell a quick fix from a repair that needs a technician.",
      "Safety comes first in every guide: unplug the appliance or switch off its breaker before touching anything inside, never put your hand into a garbage disposal, and leave gas work to a trained technician. If you smell gas, leave the house and call your gas utility or 911 from outside.",
    ],
  },
];
