import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type NavLink = {
  label: string;
  href: string;
};

export type ServiceBadge = "most-requested" | "same-day";

export type Service = {
  slug: string;
  /** Card title, e.g. "Refrigerators" */
  name: string;
  /** Menu / link label, e.g. "Refrigerator Repair" */
  repairLabel: string;
  /** Word used in "View … Service", e.g. "Oven" */
  shortName: string;
  /** Short label used by the booking chips, e.g. "Refrigerator" */
  bookingLabel: string;
  models: string;
  symptoms: [string, string, string];
  cta: string;
  badge?: ServiceBadge;
  image: string;
  imageAlt: string;
  icon: IconComponent;
};

export type Brand = {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** Rendered logo height in px */
  displayHeight: number;
};

export type Job = {
  slug: string;
  town: string;
  title: string;
  symptom: string;
  before: string;
  after: string;
};

export type Review = {
  quote: string;
  author: string;
  town: string;
  avatar: string;
};

export type Tone = "blue" | "amber" | "green";

export type Step = {
  label: string;
  title: string;
  description: string;
  tag: string;
  tone: Tone;
  icon: IconComponent;
};

export type Perk = {
  title: string;
  description: string;
  icon: IconComponent;
};

export type PostCategory = "Maintenance checklist" | "Troubleshooting" | "Homeowner tips";

export type Post = {
  slug: string;
  /** Known categories get their design colour; others use the brand tone. */
  category: PostCategory | (string & {});
  cover: string;
  coverAlt: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type MapPin = {
  town: string;
  /** Tailwind position classes inside the map panel */
  position: string;
};

export type ServiceProblem = { title: string; description: string };

export type ServiceJob = {
  title: string;
  description: string;
  town: string;
  brand: string;
  before: string;
  after: string;
};

export type ServiceDetail = {
  /** Display name used in headings, e.g. "Oven & Range" */
  name: string;
  aboutTitle: string;
  intro: [string, string];
  types: string[];
  problems: ServiceProblem[];
  jobs: ServiceJob[];
  guides: Post[];
  faqs: FaqItem[];
};

export type BlogAuthor = { name: string; role: string };

/** A full blog post (listing + article). Extends the teaser fields used by `PostCard`. */
export type BlogPost = Post & {
  appliance: { slug: string; name: string };
  author: BlogAuthor;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  tip?: string;
};
