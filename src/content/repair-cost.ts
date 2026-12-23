import { DIAGNOSTIC_FEE, FEE_TERMS, WARRANTY } from "@/constants";
import type { FaqItem, ServiceGuideSection } from "@/types";

/**
 * The /appliance-repair-cost guide (spec 032). The owner shows one price only, the diagnostic fee; every repair is
 * quoted after diagnosis (2026-12-23). So the page explains how pricing works and what moves a quote, with real
 * jobs as examples, and never prints price ranges. The examples must match `jobs.ts`.
 */
export const REPAIR_COST_PAGE = {
  title: "Appliance Repair Cost in Baltimore County",
  description: `What appliance repair costs with Fix Appliance: a ${DIAGNOSTIC_FEE} service call credited toward the repair, and a written quote before any work begins.`,
  hero: {
    eyebrow: "Pricing",
    lead: `Every repair starts with a ${DIAGNOSTIC_FEE} service call and diagnosis. We find the cause, then quote the repair in writing before any work begins. If you go ahead, the ${DIAGNOSTIC_FEE} is credited toward the repair; if you don't, it is the only charge.`,
    trust: [`${DIAGNOSTIC_FEE} Service Call`, "Credited Toward the Repair", "Written Quote First", WARRANTY.title],
  },
  sections: [
    {
      heading: "What an Appliance Service Call Costs",
      paragraphs: [
        FEE_TERMS,
        "The service call is the visit and the diagnosis: we test the appliance, find the failed part or the cause, and show you what we found before we talk about the repair.",
      ],
    },
    {
      heading: "How We Quote a Repair",
      paragraphs: [
        "After the diagnosis, you get a written quote for the repair, parts and labor, before any work starts. Nothing is done until you approve it. If we think a repair is not worth it on your appliance, we say so.",
        "The repair is quoted after the diagnosis, not before, because the same symptom can come from a small part or a large one. A refrigerator that is warm inside can need a fan motor or a sealed-system repair; only testing tells which.",
      ],
    },
    {
      heading: "What Makes a Repair Cost More or Less",
      paragraphs: ["Four things move a quote the most:"],
      list: [
        "Whether a part is needed at all. Clearing an LG washer drain filter in Cockeysville, a Samsung FlexWash filter in Parkville and a Samsung door ice maker in Reisterstown took no parts.",
        "The part itself. Belts, heating elements and fan motors are smaller repairs than an evaporator, a compressor or a main control board.",
        "How hard the part is to reach. The bake element on a Maytag oven in Pikesville sits under the oven floor, and a dishwasher pump means pulling the dishwasher out of its space.",
        "The appliance. Built-in and premium brands such as Sub-Zero, Viking and GE Monogram use costlier parts and take longer to service.",
      ],
    },
    {
      heading: "Is the Repair Worth It?",
      paragraphs: [
        "A common rule of thumb is the 50/50 rule: if an appliance is past half of its expected life and the repair costs more than half the price of a comparable new one, replacing it usually makes more sense. Wear parts on a newer appliance are almost always worth fixing; a major failure on an old one often is not.",
      ],
    },
    {
      heading: "Warranty on Every Repair",
      paragraphs: [
        `Repairs carry our warranty: ${WARRANTY.short}. ${WARRANTY.covers} The period that applies is written on your invoice.`,
      ],
    },
  ] satisfies ServiceGuideSection[],
};

/** Questions only this page answers; the service call and "is it worth it" questions live on Home (spec 024). */
export const REPAIR_COST_FAQS: FaqItem[] = [
  {
    question: "Do appliance repair technicians charge by the hour?",
    answer:
      "Some do. We give you a written quote for the whole repair, parts and labor, before any work starts, so you know the total before you agree.",
  },
  {
    question: "Can you tell me what a repair will cost before you see the appliance?",
    answer: `We can tell you what usually causes a problem, but the repair is quoted after the diagnosis, once we know which part failed. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead.`,
  },
  {
    question: "What is the most expensive part to replace on a washing machine?",
    answer:
      "On most washers, the largest repairs are the drive motor, the main control board and, on front-loaders, the drum bearings, which mean taking the tub apart. Pumps, belts, filters and door seals are much smaller jobs.",
  },
  {
    question: "Why is a sealed-system repair on a refrigerator one of the largest repairs?",
    answer:
      "The sealed system is the compressor, the coils and the refrigerant lines between them. Repairing it means opening the system, fixing the leak or part, then evacuating and recharging the refrigerant, work that needs EPA 608 certification. We are EPA 608 certified.",
  },
];
