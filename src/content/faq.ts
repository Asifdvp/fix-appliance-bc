import { BOOKING_PHOTOS, CONTACT, DIAGNOSTIC_FEE, FEE_TERMS, HOURS, RATING, WARRANTY } from "@/constants";
import { joinList } from "@/shared/lib/utils";
import type { FaqItem } from "@/types";
import { JOB_LOG } from "./jobs";
import { SERVICE_COVERAGE, SERVICE_TOWNS } from "./service-area";
import { SERVICES } from "./services";

// One question, one page (spec 024): every question below lives only on the page that owns its topic, and
// `PAGE_FAQS` (faq-index.ts) fails the build if one repeats. Policy facts come from `@/constants`.

/** Built from `SERVICE_TOWNS`, so the answer follows the owner's town list (2026-12-23). */
export const AREA_ANSWER = `We serve Baltimore County, Baltimore City and nearby parts of Carroll, Howard, Harford and Anne Arundel counties from our base in Reisterstown. Our main towns are ${joinList(SERVICE_TOWNS.map((town) => town.name))}. Not listed? Call us: we cover many nearby communities too.`;

/** Published jobs per appliance, most repaired first (from `jobs.ts`, so the answer follows new jobs). */
function countJobsByAppliance() {
  const counts = new Map<string, number>();
  for (const { appliance } of JOB_LOG) counts.set(appliance, (counts.get(appliance) ?? 0) + 1);
  return [...counts]
    .sort(([, a], [, b]) => b - a)
    .map(([slug, count]) => ({
      name: SERVICES.find((service) => service.slug === slug)?.name.toLowerCase() ?? slug,
      count,
    }));
}
const JOB_COUNTS = countJobsByAppliance();

/** Main towns of one county, in the owner's order. */
const townsIn = (region: string) => SERVICE_TOWNS.filter((town) => town.county === region).map((town) => town.name);

/** Home page: the questions people ask before they book anyone (search and "People also ask"). */
export const HOME_FAQS: FaqItem[] = [
  {
    question: "Where can I find appliance repair near me in Baltimore County?",
    answer:
      "We provide appliance repair across Baltimore County, Baltimore City and nearby parts of Carroll, Howard, Harford and Anne Arundel counties, from our base in Reisterstown. Towns we serve include Owings Mills, Pikesville, Towson, Catonsville, Westminster, Columbia, Bel Air and Annapolis. Book online any time or call us to check today’s availability.",
  },
  {
    question: "How much does an appliance service call cost in Baltimore County?",
    answer: `${FEE_TERMS} You always get a clear quote before any work begins.`,
  },
  {
    question: "Do you offer same-day appliance repair?",
    answer: `Yes, when our schedule allows. Call ${CONTACT.phone} to check today’s availability. We work ${HOURS.long}; we are not a 24-hour emergency service. If a part has to be ordered, we schedule a return visit to finish the repair.`,
  },
  {
    question: "What does your repair warranty cover?",
    answer: `${WARRANTY.terms} ${WARRANTY.covers} It does not cover ${joinList(WARRANTY.exclusions, "or")}. ${WARRANTY.response}`,
  },
  {
    question: "Which appliances do you repair?",
    answer:
      "We repair refrigerators and freezers (including sealed-system repairs), washers, dryers, dishwashers, gas and electric ranges, ovens, cooktops and stoves, garbage disposals, and ice makers built into refrigerators.",
  },
  {
    question: "Which brands do you service?",
    answer:
      "Most major household brands, including Whirlpool, GE, Samsung, LG, Maytag, Bosch, KitchenAid, Frigidaire and Electrolux, plus built-in brands like Sub-Zero, Wolf, Thermador and Viking.",
  },
  {
    question: "Is it worth it to fix an appliance?",
    answer:
      "Usually, when the appliance is less than halfway through its expected life and the repair costs less than half the price of a comparable new one (the 50/50 rule). Built-in and premium appliances are almost always worth repairing. If a repair does not make sense, we tell you.",
  },
  {
    question: "Who has the best appliance repair service in Baltimore County?",
    answer: `Judge any company on what you can check: certification, clear pricing, warranty and reviews. We are EPA 608 certified and use genuine OEM parts. Our diagnostic is ${DIAGNOSTIC_FEE}, credited to the repair; our warranty is ${WARRANTY.short}; we publish photos of real jobs; and we hold a ${RATING.value}-star rating from ${RATING.count} ${RATING.source}.`,
  },
];

/** Services page: questions about what we repair as a whole. */
export const SERVICES_FAQS: FaqItem[] = [
  {
    question: "Which appliance breaks down the most?",
    answer: `In our own job records, ${JOB_COUNTS[0].name} come first. Of the ${JOB_LOG.length} repairs we have published: ${joinList(JOB_COUNTS.map(({ name, count }) => `${name} ${count}`))}.`,
  },
  {
    question: "What are the most common appliance repairs?",
    answer:
      "In our jobs: refrigerator evaporator and condenser fans, washer drain pumps and clogged drain filters, dryer heating elements and lint buildup, and dishwasher pumps. Each one is written up on our Recent Jobs page.",
  },
  {
    question: "Do you repair commercial appliances?",
    answer:
      "No. We repair household appliances in homes only, not commercial kitchen, laundry or refrigeration equipment.",
  },
  {
    question: "Do you offer discounts for returning customers or veterans?",
    answer:
      "Yes. Returning and regular customers can receive better pricing through our customer loyalty program, and our Support Our Veterans program offers special assistance to U.S. military veterans. Mention it when you book.",
  },
];

export const BRAND_FAQS: FaqItem[] = [
  {
    question: "Do you repair high-end built-in brands?",
    answer:
      "Yes. We work on built-in brands such as Sub-Zero, Wolf, Thermador, Viking and Bosch, including sealed-system work that requires EPA Section 608 certification.",
  },
  {
    question: "Do you repair brands not listed on this page?",
    answer:
      "Usually, yes: JennAir, Dacor, Fisher & Paykel, Café, Monogram, Speed Queen and Hotpoint, among others. The one brand we do not service is Miele. Tell us the brand and model when you book.",
  },
  {
    question: "What replacement parts do you use?",
    answer:
      "We use only genuine OEM parts from your appliance’s manufacturer, never aftermarket parts. We confirm the right part for your model before any work begins.",
  },
  {
    question: "My appliance is still under the manufacturer’s warranty. Can you fix it?",
    answer:
      "Check with the manufacturer first, since their warranty may cover the visit. If it has expired or they cannot come out quickly, we can help.",
  },
  {
    question: "Do you work on older or discontinued models?",
    answer:
      "Often, yes. Send us the brand and model number from the sticker inside the door and we will confirm parts availability before booking.",
  },
];

export const JOB_FAQS: FaqItem[] = [
  {
    question: "Are these photos from real jobs?",
    answer: "Yes. We only publish photos and details from repairs we have actually completed.",
  },
  {
    question: "Do you fix most problems on the first visit?",
    answer:
      "Some repairs are finished on the first visit. When a part has to be ordered, we explain the timeline and schedule a return visit to complete the job.",
  },
  {
    question: "Will I get a quote before the repair?",
    answer:
      "Yes. We diagnose the problem first and give you a clear, upfront quote. Nothing is repaired until you approve it.",
  },
];

/** Service Area page: the only home of the coverage questions. */
export const SERVICE_AREA_FAQS: FaqItem[] = [
  { question: "Which areas do you serve?", answer: AREA_ANSWER },
  {
    question: "Do you serve Baltimore City?",
    answer:
      "Yes. We repair appliances in Baltimore City as well as across Baltimore County. Call or book online with your address and we will confirm the visit.",
  },
  {
    question: "Do you serve Howard, Harford and Anne Arundel counties?",
    answer: `Yes, in the parts nearest to us. Main towns: ${joinList(townsIn("Howard County"))} in Howard County; ${joinList(townsIn("Harford County"))} in Harford County; ${joinList(townsIn("Anne Arundel County"))} in Anne Arundel County. The full list of ${SERVICE_COVERAGE.reduce((sum, { places }) => sum + places.length, 0)} communities is on this page.`,
  },
  {
    question: "My town is not on the list. Can you still come out?",
    answer:
      "Often, yes. Call us or submit a request with your address and we will tell you honestly whether we can schedule a visit.",
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "When can I request an appointment?",
    answer: `Online requests are accepted 24/7. We confirm every request during business hours: ${HOURS.long}.`,
  },
  {
    question: "What information should I have ready?",
    answer:
      "The appliance brand, model number (usually on a sticker inside the door or on the back) and a short description of the problem.",
  },
  {
    question: "Can I send photos of the problem before the visit?",
    answer: `Yes. The online request form takes up to ${BOOKING_PHOTOS.max} photos: the problem, an error code on the display or the model sticker. They help us prepare before we arrive.`,
  },
];
