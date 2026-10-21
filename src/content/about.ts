import { RATING } from "@/constants";
import { AwardIcon, DocumentIcon, ShieldCheckIcon, WrenchIcon } from "@/shared/icons";
import type { FaqItem, IconComponent } from "@/types";

// TODO(BACKLOG): every business fact on this page (licence/cert numbers, BBB, insurance, staff, repair counts)
// comes from the design mock-up and must be confirmed by the owner before launch.

export const ABOUT_HERO = {
  eyebrow: "About Fix Appliance",
  title: "Master-Certified Appliance Repair Since 2011",
  lead: "A locally owned team of licensed technicians serving Baltimore County homes. We diagnose accurately, quote upfront and back every repair in writing.",
  trust: [
    "EPA 608 & 609 Certified",
    "Licensed & Insured in Maryland",
    "Factory-Trained Technicians",
    "90-Day to 1-Yr Warranty",
  ],
  image: "/images/photos/hero-technician-washer.jpg",
  imageAlt: "Fix Appliance master technician repairing a front-load washer",
};

export type Stat = { value: string; label: string; note: string };

export const ABOUT_STATS: Stat[] = [
  { value: "15+", label: "Years in business", note: "Serving Baltimore County since 2011" },
  { value: "12,400+", label: "Repairs completed", note: "Kitchen and laundry appliances" },
  { value: RATING.value, label: "Google rating", note: `From ${RATING.count} verified reviews` },
  { value: "92%", label: "Fixed on first visit", note: "Common parts carried on every van" },
];

export type Credential = { title: string; description: string; proof: string; icon: IconComponent };

export const CREDENTIALS: Credential[] = [
  {
    title: "EPA Section 608",
    description: "Universal certification for sealed refrigerant systems in refrigerators, freezers and ice makers.",
    proof: "Cert. #608-UNV-44217",
    icon: AwardIcon,
  },
  {
    title: "EPA Section 609",
    description: "Certified refrigerant handling and recovery for all cooling appliances.",
    proof: "Cert. #609-MD-30981",
    icon: AwardIcon,
  },
  {
    title: "Maryland HVACR License",
    description: "State-licensed for residential appliance and refrigeration service.",
    proof: "License #HVACR-71452",
    icon: DocumentIcon,
  },
  {
    title: "Fully Insured",
    description: "$2M general liability and workers’ compensation on every job.",
    proof: "Policy on file, available on request",
    icon: ShieldCheckIcon,
  },
  {
    title: "Factory Trained",
    description: "Manufacturer training on Sub-Zero, Bosch, Thermador, Whirlpool and Electrolux.",
    proof: "5 brand programs completed",
    icon: WrenchIcon,
  },
  {
    title: "BBB Accredited",
    description: "A+ rating with the Better Business Bureau since 2014.",
    proof: "Zero unresolved complaints",
    icon: DocumentIcon,
  },
];

export const STORY = {
  title: "From One Van to Baltimore County’s Trusted Repair Team",
  paragraphs: [
    "Fix Appliance began in 2011 when our founder, a factory-trained technician, saw neighbors replacing appliances that only needed a simple part. He set out to offer honest diagnoses and repairs that last.",
    "Fifteen years later we are still locally owned. Our technicians live in the communities they serve, and most of our work comes from repeat customers and referrals.",
  ],
  image: "/images/photos/kitchen-stainless-suite.jpg",
  imageAlt: "Bright kitchen with stainless steel appliances serviced by Fix Appliance",
};

export type Milestone = { year: string; title: string; description: string };

export const MILESTONES: Milestone[] = [
  {
    year: "2011",
    title: "Founded in Reisterstown",
    description: "Started as a one-van operation focused on refrigerator and washer repair.",
  },
  {
    year: "2015",
    title: "Expanded across the county",
    description: "Added a second service van and began covering Owings Mills and Pikesville.",
  },
  {
    year: "2019",
    title: "Master technician certification",
    description: "Lead technician earned EPA Universal certification and factory training on premium brands.",
  },
  {
    year: "2024",
    title: "10,000th repair",
    description: "Crossed ten thousand completed repairs with a 5.0 average rating.",
  },
];

export const MISSION = {
  statement:
    "Keep Baltimore County homes running with fast, honest repairs that extend the life of the appliances families rely on every day.",
  values: [
    {
      title: "Honest diagnosis",
      description: "If a repair isn’t worth the cost, we tell you. We never sell parts you don’t need.",
    },
    {
      title: "Done right the first time",
      description: "Our vans carry the parts most jobs need, so most repairs finish in a single visit.",
    },
    {
      title: "Respect for your home",
      description: "Shoe covers, drop cloths and a clean workspace when we leave, every time.",
    },
  ],
};

export type TeamMember = {
  name: string;
  role: string;
  years: string;
  credentials: string;
  /** TODO(BACKLOG): real portrait, 4:5 */
  photo?: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Michael Carter",
    role: "Founder & Master Technician",
    years: "18 years",
    credentials: "EPA Universal · Sub-Zero Certified",
  },
  { name: "James Whitaker", role: "Senior Technician", years: "12 years", credentials: "EPA 608 · Bosch & Thermador" },
  {
    name: "Daniel Brooks",
    role: "Laundry Specialist",
    years: "8 years",
    credentials: "Whirlpool & Electrolux Trained",
  },
  { name: "Anna Reyes", role: "Service Coordinator", years: "6 years", credentials: "Scheduling & customer care" },
];

export type Comparison = { topic: string; us: string; them: string };

export const COMPARISON: Comparison[] = [
  { topic: "Price", us: "Upfront written quote before work starts", them: "Price given after the job" },
  { topic: "Certification", us: "EPA-certified for refrigerant repairs", them: "Often not certified" },
  { topic: "Parts", us: "Common parts stocked on every van", them: "Return visit to order parts" },
  { topic: "Warranty", us: "90-day to 1-year parts & labor warranty", them: "30 days or none" },
  { topic: "Diagnostic fee", us: "Diagnostic fee credited toward repair", them: "Separate trip + diagnostic fees" },
  { topic: "Scheduling", us: "Same-day appointments, 7 days a week", them: "Weekdays only, multi-day wait" },
];

export const WARRANTY_TERMS = [
  { value: "90 days", label: "Labor warranty", description: "Covers the workmanship on every repair we perform." },
  {
    value: "1 year",
    label: "OEM parts warranty",
    description: "Covers factory parts we install, including compressors and control boards.",
  },
  {
    value: "$0",
    label: "Return visit fee",
    description: "If the same problem comes back under warranty, the fix is on us.",
  },
];

export const COMMITMENTS = [
  "Arrival within a 2-hour window, or $25 off your repair",
  "Written quote approved by you before any work begins",
  "Diagnostic fee credited toward the repair when you proceed",
  "Genuine OEM or equivalent-quality parts only",
  "Clean workspace, shoe covers and drop cloths on every visit",
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: "How long has Fix Appliance been in business?",
    answer: "We have served Baltimore County homes since 2011, with more than 12,400 repairs completed.",
  },
  {
    question: "Are your technicians certified?",
    answer:
      "Yes. Our technicians are EPA 608 & 609 certified, licensed in Maryland and factory-trained on major brands.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "We are fully licensed and carry $2M general liability and workers’ compensation coverage. Proof of insurance is available on request.",
  },
  {
    question: "What does your warranty cover?",
    answer:
      "Every repair includes a 90-day labor warranty and up to 1 year on OEM parts we install. If the same issue returns under warranty, the return visit is free.",
  },
  {
    question: "Do you run background checks on technicians?",
    answer: "Yes. Every technician is background-checked, uniformed and carries company ID.",
  },
  {
    question: "Is the diagnostic fee applied to the repair?",
    answer: "Yes. When you approve the repair, the diagnostic fee is credited toward the final price.",
  },
  {
    question: "Which areas do you serve?",
    answer: "We serve Reisterstown, Owings Mills, Pikesville and the surrounding Baltimore County area.",
  },
];
