import { DIAGNOSTIC_FEE, HOURS, RATING, SITE_NAME, WARRANTY } from "@/constants";
import { AwardIcon } from "@/shared/icons";
import type { FaqItem, IconComponent } from "@/types";

// Client brief (2026-10-30, About Us): warm, personal and genuine — a locally owned business, not a corporation.
// Only verifiable facts: no founding year, repair counts, staff profiles, licences or accreditations beyond EPA 608.
// TODO(BACKLOG): owner name, photo and personal story; real company photos.

export const ABOUT_HERO = {
  eyebrow: `About ${SITE_NAME}`,
  title: "A Local Appliance Repair Company Built on Trust",
  lead: "We are a locally owned repair company, and every job is personal to us. We communicate honestly, treat you and your home with respect, and stand behind every repair we make.",
  trust: ["Locally Owned & Operated", "EPA 608 Certified", "Honest, Upfront Quotes", WARRANTY.title],
  image: "/images/photos/hero-technician-washer.jpg",
  imageAlt: "Appliance technician repairing a front-load washer",
};

export type Stat = { value: string; label: string; note: string };

export const ABOUT_STATS: Stat[] = [
  { value: RATING.value, label: "Google rating", note: `From ${RATING.count} Google reviews` },
  { value: DIAGNOSTIC_FEE, label: "Diagnostic fee", note: "Free when you go ahead with the repair" },
  { value: "7 days", label: "Open every day", note: HOURS.long.replace("Mon – Sun: ", "") },
  { value: "Up to 1 yr", label: "Warranty", note: "90 days to 1 year, by repair and brand" },
];

export type Credential = { title: string; description: string; proof: string; icon: IconComponent };

export const CREDENTIALS: Credential[] = [
  {
    title: "EPA Section 608 Certified",
    description:
      "Type I and Type II certification to handle refrigerant — required for refrigerator and freezer sealed-system repairs.",
    proof: "Certificate available on request",
    icon: AwardIcon,
  },
];

export const STORY = {
  title: "A Local Business With a Personal Approach",
  paragraphs: [
    `${SITE_NAME} is a small, locally owned repair company. We live and work in the same communities as our customers, and we take personal responsibility for every repair.`,
    "We are not a large corporation, and we do not try to look like one. We would rather know our customers by name, be easy to reach and earn your trust one repair at a time.",
    "Our approach is simple: find the real cause of the problem, explain it in plain words, give you an honest price before any work begins and do the job right. If replacing your appliance makes more sense than repairing it, we will tell you.",
    "Many of our customers come back to us and recommend us to family and neighbors. Our Google reviews say more about us than we ever could.",
  ],
  image: "/images/photos/kitchen-stainless-suite.jpg",
  imageAlt: "Kitchen with stainless steel appliances",
};

/** "How we work" steps (rendered by `Story`; `year` is the step number). */
export type Milestone = { year: string; title: string; description: string };

export const MILESTONES: Milestone[] = [
  {
    year: "01",
    title: "We listen",
    description: "Tell us what is happening with your appliance. We take the time to understand the problem.",
  },
  {
    year: "02",
    title: "Honest diagnosis",
    description: "We find the real cause and explain your options, including whether a repair is worth it.",
  },
  {
    year: "03",
    title: "Clear price first",
    description: `You get a clear quote before any work begins. If you go ahead, the ${DIAGNOSTIC_FEE} fee is applied to the repair.`,
  },
  {
    year: "04",
    title: "We stand behind it",
    description: "Every repair comes with a warranty, and any covered repair is done at no additional charge.",
  },
];

export const MISSION = {
  statement:
    "Our priority isn’t just finishing another repair or making a profit. It’s making sure every customer feels respected, is treated fairly and is genuinely glad they chose us.",
  values: [
    {
      title: "Treated fairly",
      description: "Honest advice and fair prices, even when the right answer is not to repair.",
    },
    {
      title: "Treated with respect",
      description: "Respect for your time, your home and your decision about whether to proceed.",
    },
    {
      title: "Glad you called us",
      description: "We measure success by how you feel when we leave, not by the size of the invoice.",
    },
  ],
};

/** "What Sets Us Apart": what customers can count on, without comparisons to other companies. */
export type Value = { title: string; description: string };

export const VALUES: Value[] = [
  {
    title: "Honest recommendations",
    description: "We tell you what your appliance really needs, and when replacing it makes more sense than a repair.",
  },
  {
    title: "Transparent pricing",
    description: `A clear quote before any work begins. If you go ahead, the ${DIAGNOSTIC_FEE} diagnostic fee is applied to your repair, not added on top.`,
  },
  {
    title: "Respectful communication",
    description: "Straight answers in plain words, and respect for your time and your home.",
  },
  {
    title: "Quality workmanship",
    description: "Careful, professional work on every repair, from the first diagnosis to the final test.",
  },
  {
    title: "We stand behind our repairs",
    description: `${WARRANTY.terms}`,
  },
];

export const WARRANTY_TERMS = [
  {
    value: "90 days",
    label: "Standard coverage",
    description: "Parts and labor on the repairs we perform.",
  },
  {
    value: "Up to 1 year",
    label: "Extended coverage",
    description: "Depending on the type of repair and the appliance brand.",
  },
  {
    value: "$0",
    label: "Warranty repairs",
    description: "Any repair covered under our warranty is done at no additional charge.",
  },
];

export const COMMITMENTS = [
  "An honest diagnosis and a clear quote before any work begins",
  `Free diagnostics when you go ahead — the ${DIAGNOSTIC_FEE} fee is applied to your repair`,
  "Respectful, straightforward communication from start to finish",
  "Warranty repairs at no additional charge",
  "Better pricing for returning customers through our loyalty program",
  "Special assistance for veterans through our Support Our Veterans program",
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: "Who will come to my home?",
    answer:
      "We are a small, locally owned business, so the people you speak with take personal responsibility for your repair.",
  },
  {
    question: "What certification do you hold?",
    answer:
      "We are EPA Section 608 certified (Type I and Type II), the certification required to handle refrigerant, including refrigerator sealed-system repairs.",
  },
  {
    question: "What does your warranty cover?",
    answer: WARRANTY.terms,
  },
  {
    question: "Is the diagnostic fee applied to the repair?",
    answer: `Yes. Our service call and diagnostic fee is ${DIAGNOSTIC_FEE}. If you approve the repair, it is fully applied toward the total repair cost — it is not an extra charge on top of your quote.`,
  },
  {
    question: "Will you tell me if a repair isn’t worth it?",
    answer: "Yes. If replacing the appliance makes more financial sense than repairing it, we will tell you honestly.",
  },
  {
    question: "Do you have programs for returning customers and veterans?",
    answer:
      "Yes. Returning and regular customers can receive better pricing through our loyalty program, and our Support Our Veterans program offers special assistance and consideration to U.S. military veterans.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We serve Reisterstown, Owings Mills, Pikesville, Westminster, Towson, Cockeysville, Parkville, White Marsh, Severna Park and nearby communities across Baltimore, Carroll, Harford, Howard and Anne Arundel counties.",
  },
];
