import { CONTACT, DIAGNOSTIC_FEE, HOURS, RATING, SITE_NAME, WARRANTY } from "@/constants";
import { ShieldCheckIcon } from "@/shared/icons";
import type { FaqItem, IconComponent } from "@/types";

// Layout: About — REVISED export (2026-11-06). Facts follow the client's email, which overrides the export where they
// differ: EPA 608 certified, $79 fully credited to an approved repair. Warranty (180 days / 1 year) and genuine OEM
// parts confirmed by the owner (2026-12-12).
// "Licensed & Insured" was restored at the client's request (2026-11-08).
// TODO(BACKLOG): owner name, photo and bio; service vehicle and tools photos; real company photos.

export const ABOUT_HERO = {
  eyebrow: "About Fix Appliance",
  title: "A Local Appliance Repair Company Built on Trust.",
  lead: `At ${SITE_NAME}, we believe appliance repair should be straightforward, honest, and dependable. As a locally owned business, we take personal responsibility for the quality of our work and the experience of every customer we serve.`,
  trust: [
    "Locally Owned & Operated",
    "Licensed & Insured",
    "EPA Section 608 Certified (Type I & II)",
    "Honest, Upfront Quotes",
    WARRANTY.title,
  ],
  image: "/images/photos/hero-technician-washer.jpg",
  imageAlt: "Front-load washer being repaired in a home",
};

export type Stat = { value: string; label: string; note: string };

export const ABOUT_STATS: Stat[] = [
  { value: RATING.value, label: "Google rating", note: `From ${RATING.count} Google reviews` },
  { value: "7 days", label: "Open every day", note: HOURS.long.replace("Mon – Sun: ", "") },
  { value: "180 days", label: "Warranty", note: "1 year on selected repairs" },
  { value: "24/7", label: "Online requests", note: "Book anytime, we confirm in business hours" },
];

export const STORY = {
  title: "Owner-Operated, Personally Accountable",
  paragraphs: [
    "We are not a call center or a national chain. When you call Fix Appliance, you deal directly with the person who will diagnose and repair your appliance.",
    "Our approach is simple: carefully diagnose the problem, explain the available options, provide a clear repair quote, and complete the work professionally.",
    "We believe customers deserve honest recommendations, even when replacing an appliance makes more financial sense than repairing it.",
  ],
  /** Shown until `OWNER` is filled in. */
  image: "/images/photos/kitchen-stainless-suite.jpg",
  imageAlt: "Kitchen with stainless steel appliances",
  /** TODO(BACKLOG): service vehicle and tools & equipment photos; the two tiles appear once added. */
  gallery: [] as { src: string; alt: string }[],
};

export type Owner = { name: string; role: string; bio: string; photo: string; photoAlt: string };

/** TODO(BACKLOG): "Meet the owner" card; it stays hidden until the client sends a name, photo and a few sentences. */
export const OWNER: Owner | null = null;

export const VALUES_INTRO = {
  eyebrow: "What we stand for",
  title: "The Values Our Company Is Built On",
  statement:
    "Our priority isn’t just finishing another repair or making a profit. It’s making sure every customer feels respected, is treated fairly and is genuinely glad they chose us.",
};

export type Value = { title: string; description: string };

export const VALUES: Value[] = [
  {
    title: "Honest recommendations",
    description: "We tell you what we find, what it will cost and whether the repair is worth it.",
  },
  {
    title: "Transparent pricing",
    description: `A clear quote before any work begins. If you go ahead, the ${DIAGNOSTIC_FEE} fee goes toward your repair.`,
  },
  {
    title: "Respectful communication",
    description: "Straight answers in plain words, and care for your home, your time and your budget.",
  },
  {
    title: "Quality workmanship",
    description: "Careful diagnosis, genuine OEM parts and work done properly.",
  },
  {
    title: "Standing behind our repairs",
    description:
      "Our standard warranty is 180 days, with 1 year on selected repairs, and covered repairs cost nothing extra.",
  },
];

export type Credential = { title: string; description: string; icon: IconComponent };

export const CREDENTIALS: Credential[] = [
  {
    title: "EPA Section 608 — Type I & Type II",
    description:
      "Certified to handle refrigerant on small appliances (Type I) and high-pressure systems (Type II), including refrigerator sealed-system repairs.",
    icon: ShieldCheckIcon,
  },
];

export const WARRANTY_TERMS: Value[] = [
  {
    title: "Standard coverage",
    description: "180 days on installed parts and labor.",
  },
  {
    title: "Extended coverage",
    description:
      "1 year on selected repairs. If a manufacturer’s limits restrict coverage to 90 days, we tell you before you approve the repair. Your exact coverage is listed on your invoice.",
  },
  {
    title: "Free warranty repairs",
    description: "Any repair covered under our warranty is performed at no additional charge.",
  },
];

export const COMMITMENTS = [
  "We inspect your appliance, identify the problem and explain our findings.",
  "You receive a clear repair quote before any work begins. You decide whether to proceed.",
  `Our service call and diagnostic fee is ${DIAGNOSTIC_FEE}. If you approve the repair, it is fully credited toward the total cost.`,
  "If replacing makes more financial sense than repairing, we will tell you.",
  "We complete the approved repair with genuine OEM parts.",
  `Open ${HOURS.long.replace("Mon – Sun: ", "")}, seven days a week. Online requests accepted 24/7.`,
];

export const VETERANS_PROGRAM = {
  eyebrow: "Support Our Veterans",
  title: "Support Our Veterans — Giving Back to Those Who Served",
  paragraphs: [
    `At ${SITE_NAME}, we proudly recognize and honor the men and women who have served our country.`,
    "We believe that appreciation should go beyond words. That’s why we have a special support program dedicated to helping veterans with their appliance repair needs.",
    "Our goal is simple: to give back to those who have given so much through respectful service, personal attention, and meaningful assistance.",
  ],
  cta: "Ask About Veteran Support",
  href: CONTACT.phoneHref,
  note: "Veterans: please mention your service when you book.",
};

export const LOYALTY_PROGRAM = {
  eyebrow: "Customer Loyalty Program",
  title: "Better Pricing for Returning Customers",
  description:
    "Returning and regular customers have the opportunity to receive better pricing on our repair services. It is our way of showing appreciation to customers who continue to choose our company for their appliance repair needs.",
  cta: "Ask About Loyalty Pricing",
  href: CONTACT.phoneHref,
};

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: "Are you a local company?",
    answer: `Yes. ${SITE_NAME} is a locally owned, owner-operated residential appliance repair business.`,
  },
  {
    question: "What certifications do you hold?",
    answer:
      "We are EPA Section 608 certified (Type I and Type II), the certification required to handle refrigerant, including refrigerator sealed-system repairs.",
  },
  {
    question: "What does your warranty cover?",
    answer: WARRANTY.terms,
  },
  {
    question: "Will I know the price before the repair starts?",
    answer: `Yes. We diagnose the problem first and give you a clear repair quote. No work begins until you approve it. Our service call and diagnostic fee is ${DIAGNOSTIC_FEE}. If you approve the repair, it is fully credited toward the total repair cost — it is not an extra charge on top of your quote.`,
  },
  {
    question: "Will you tell me if a repair is not worth it?",
    answer: "Yes. If replacing the appliance makes more financial sense than repairing it, we will tell you honestly.",
  },
  {
    question: "What are your hours?",
    answer: `We work ${HOURS.long.replace("Mon – Sun: ", "").replace(" – ", " to ")}, seven days a week. You can submit an appointment request online at any time.`,
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We serve Reisterstown, Owings Mills, Pikesville, Westminster, Towson, Cockeysville, Parkville, White Marsh, Severna Park and nearby communities across Baltimore, Carroll, Harford, Howard and Anne Arundel counties.",
  },
];
