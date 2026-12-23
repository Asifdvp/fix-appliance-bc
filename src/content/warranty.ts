import { CONTACT, FEE_TERMS, PARTS, WARRANTY } from "@/constants";
import type { FaqItem, ServiceGuideSection } from "@/types";

/**
 * The /warranty page (spec 031): the client's warranty and service terms in one place. Every term comes from the
 * constants that the Terms of Service, About and FAQ also read, so the page can never disagree with them.
 */
export const WARRANTY_PAGE = {
  title: "Appliance Repair Warranty & Service Terms",
  description:
    "Our appliance repair warranty: 180 days standard, 1 year on selected repairs, covering the parts we install and our work. What is covered and how to claim.",
  hero: {
    eyebrow: "Our warranty",
    lead: `${WARRANTY.terms} ${WARRANTY.covers}`,
    trust: [WARRANTY.title, "Parts & Labor Covered", "Response in 3 Business Days", PARTS.title],
  },
  sections: [
    {
      heading: "What Our Warranty Covers",
      paragraphs: [
        "If a part we installed fails, or the problem we repaired comes back because of our work, we fix it at no additional charge.",
        "Most repairs carry our standard 180-day warranty. Selected repairs carry 1 year. The period that applies to your repair is written on your invoice, so keep it with your appliance papers.",
      ],
    },
    {
      heading: "What the Warranty Does Not Cover",
      paragraphs: [
        "A warranty covers what we did. It cannot cover a different part that fails later or damage from outside causes. It does not cover:",
      ],
      list: WARRANTY.exclusions.map((item) => item.charAt(0).toUpperCase() + item.slice(1)),
    },
    {
      heading: "How to Make a Warranty Request",
      paragraphs: [
        `Call us at ${CONTACT.phone} or send a request online, and have your invoice number ready. ${WARRANTY.response} We come back, check the repair, and fix it if the problem is covered.`,
      ],
    },
    {
      heading: "Parts, Fees and Quotes",
      paragraphs: [
        `${PARTS.terms} ${PARTS.customerParts}`,
        `${FEE_TERMS} Every repair is quoted in writing before any work begins.`,
      ],
    },
  ] satisfies ServiceGuideSection[],
};

/** Questions only the warranty page answers; the general warranty question lives on Home (spec 024). */
export const WARRANTY_FAQS: FaqItem[] = [
  {
    question: "How do I know how long my repair is covered?",
    answer:
      "Check your invoice. It lists the warranty period for your repair: 180 days as standard, or 1 year on selected repairs.",
  },
  {
    question: "Is a new clog covered after you clear a drain or disposal?",
    answer:
      "No. Clearing a clog removes the blockage that is there on the day. A new blockage later comes from what goes down the drain, not from our repair, so it is not covered.",
  },
  {
    question: "Can you install a part I bought myself?",
    answer:
      "No. We install only genuine OEM parts that we source and match to your model, because those are the parts our warranty can stand behind.",
  },
  {
    question: "Does a warranty visit cost anything?",
    answer:
      "No. A repair covered by our warranty is performed at no additional charge. If the problem turns out not to be covered, we tell you before any work and quote it like any other repair.",
  },
];
