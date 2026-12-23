import { CONTACT, DIAGNOSTIC_FEE, GAS_LEAK_NOTICE, HOURS, WARRANTY } from "@/constants";
import { joinList } from "@/shared/lib/utils";
import type { FaqItem } from "@/types";
import { SERVICE_TOWNS } from "./service-area";

// Shared answers so the same policy reads the same everywhere (client brief, 2026-10-30).
const WARRANTY_ANSWER = `Yes. We stand behind every repair. ${WARRANTY.terms}`;
/** Built from `SERVICE_TOWNS`, so the answer follows the owner's town list (2026-12-23). */
export const AREA_ANSWER = `We serve Baltimore County, Baltimore City and nearby parts of Carroll, Howard, Harford and Anne Arundel counties from our base in Reisterstown. Our main towns are ${joinList(SERVICE_TOWNS.map((town) => town.name))}. Not listed? Call us: we cover many nearby communities too.`;
const FEE_ANSWER = `Our service call and diagnostic fee is ${DIAGNOSTIC_FEE}. If you approve the repair, the fee is fully credited toward the total repair cost — it is not an extra charge on top of your quote, so diagnostics are free when you go ahead with the repair.`;
const SAME_DAY_ANSWER = `Same-day appointments are available when our schedule allows. Call ${CONTACT.phone} to check today’s availability. Some repairs need replacement parts to be ordered, which can add a return visit.`;

/** Home page only: the local question people search, ahead of the shared FAQ. */
export const HOME_FAQS: FaqItem[] = [
  {
    question: "Where can I find appliance repair near me in Baltimore County?",
    answer:
      "We provide appliance repair across Baltimore County, Baltimore City and nearby parts of Carroll, Howard, Harford and Anne Arundel counties, from our base in Reisterstown. Towns we serve include Owings Mills, Pikesville, Towson, Catonsville, Westminster, Columbia, Bel Air and Annapolis. Book online any time or call us to check today’s availability.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Which appliances do you repair?",
    answer:
      "We repair refrigerators and freezers (including sealed-system repairs), washers, dryers, dishwashers, gas and electric ranges, ovens, cooktops and stoves, garbage disposals, and ice makers built into refrigerators.",
  },
  { question: "Do you offer same-day service?", answer: SAME_DAY_ANSWER },
  {
    question: "How much is the service call?",
    answer: `${FEE_ANSWER} You always get a clear quote before any work begins, and nothing is repaired without your approval.`,
  },
  {
    question: "Which brands do you service?",
    answer: "We work on most major residential brands, including Whirlpool, GE, Samsung, LG, Bosch and Sub-Zero.",
  },
  { question: "Is your work guaranteed?", answer: WARRANTY_ANSWER },
  {
    question: "Are you certified?",
    answer:
      "Yes. We are EPA Section 608 certified (Type I and Type II), the certification required to handle refrigerant, including refrigerator sealed-system repairs.",
  },
  {
    question: "Do you offer discounts for returning customers or veterans?",
    answer:
      "Yes. Returning and regular customers can receive better pricing through our customer loyalty program, and our Support Our Veterans program offers special assistance to U.S. military veterans. Mention it when you book.",
  },
  { question: "Which areas do you serve?", answer: AREA_ANSWER },
];

export const BRAND_FAQS: FaqItem[] = [
  {
    question: "Do you repair high-end built-in brands?",
    answer:
      "Yes. We work on built-in brands such as Sub-Zero, Thermador and Bosch, including sealed-system work that requires EPA Section 608 certification.",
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
  { question: "How quickly can you come out?", answer: SAME_DAY_ANSWER },
  {
    question: "Are these photos from real jobs?",
    answer: "We only publish photos and details from repairs we have actually completed.",
  },
  {
    question: "Do you fix most problems on the first visit?",
    answer:
      "We carry common parts, so many repairs are finished on the first visit. If a part has to be ordered, we explain the timeline and schedule a return visit.",
  },
  {
    question: "Will I get a quote before the repair?",
    answer: "Yes. We diagnose the problem first and give you a clear, upfront quote. You decide whether to proceed.",
  },
  { question: "Is the repair guaranteed?", answer: WARRANTY_ANSWER },
  { question: "Which areas do you serve?", answer: AREA_ANSWER },
];

/** Service Area page (design questions; client facts). */
export const SERVICE_AREA_FAQS: FaqItem[] = [
  { question: "Which areas do you serve?", answer: AREA_ANSWER },
  {
    question: "My town is not on the list. Can you still come out?",
    answer:
      "Often, yes. Call us or submit a request with your address and we will tell you honestly whether we can schedule a visit.",
  },
  {
    question: "Do you offer same-day appointments?",
    answer: `Same-day appointments are available when our schedule allows. Otherwise we book the next available appointment, 7 days a week (${HOURS.long}).`,
  },
  {
    question: "What does a service visit cost?",
    answer: `${FEE_ANSWER} You receive a clear quote before any work begins.`,
  },
  {
    question: "When can I request an appointment?",
    answer: "Online requests are accepted 24/7. We confirm every request during business hours.",
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "When are you open?",
    answer: `Our hours are ${HOURS.long}. You can send an appointment request online at any time, and we will contact you during business hours.`,
  },
  { question: "Do you charge for the diagnostic visit?", answer: FEE_ANSWER },
  {
    question: "Will I get a price before work starts?",
    answer: "Always. We give you a clear quote and nothing is repaired until you approve it.",
  },
  {
    question: "What information should I have ready?",
    answer:
      "The appliance brand, model number (usually on a sticker inside the door or on the back) and a short description of the problem.",
  },
  { question: "Which areas do you serve?", answer: AREA_ANSWER },
  {
    question: "What should I do if I smell gas?",
    answer: `${GAS_LEAK_NOTICE} A suspected gas leak is an emergency for your gas utility, not a repair appointment.`,
  },
];
