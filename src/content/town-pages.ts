import { DIAGNOSTIC_FEE, WARRANTY } from "@/constants";
import type { FaqItem, ServiceTown, TownPage } from "@/types";
import { JOB_LOG } from "./jobs";
import { SERVICE_TOWNS } from "./service-area";

/**
 * Town pages (spec 020). A town gets one only with 3+ real jobs there and 50+ local searches a month (SearchAtlas,
 * 2026-12-13). Each lead names the jobs the owner reported for that town; keep it in step with `jobs.ts`.
 */
export const TOWN_PAGES: TownPage[] = [
  {
    slug: "towson",
    town: "Towson",
    lead: "We drive in from Reisterstown and repair appliances in Towson homes across ZIP codes 21204 and 21286. Recent Towson jobs include two Whirlpool dryers, a Sub-Zero and a GE Monogram refrigerator, and an induction range.",
    description: `Appliance repair in Towson, MD: refrigerators, washers, dryers, ovens and more. Real local jobs, genuine OEM parts, ${DIAGNOSTIC_FEE} diagnostic credited to the repair.`,
  },
  {
    slug: "westminster",
    town: "Westminster",
    lead: "We repair appliances in Westminster and across ZIP codes 21157 and 21158 in Carroll County. Most of our recent Westminster calls were refrigerators: a Samsung French-door, two GE refrigerators and a Maytag ice maker, plus an LG dishwasher.",
    description:
      "Appliance repair in Westminster, MD (21157, 21158). Refrigerators, ice makers, dishwashers and more, with real local jobs and a clear quote before any work.",
  },
  {
    slug: "owings-mills",
    town: "Owings Mills",
    lead: "Owings Mills is right next to our Reisterstown base, so it is one of the easiest places for us to get to. Recent jobs here include GE and LG front-load washers, a Whirlpool dishwasher and an LG side-by-side refrigerator.",
    description:
      "Appliance repair in Owings Mills, MD (21117), next to our Reisterstown base. Washers, dishwashers, refrigerators and more. Open 7 days, genuine OEM parts.",
  },
  {
    slug: "parkville",
    town: "Parkville",
    lead: "We repair appliances in Parkville homes in ZIP code 21234. All three of our recent Parkville jobs were Samsung appliances: two front-load washers and an electric range with a cracked glass top.",
    description:
      "Appliance repair in Parkville, MD (21234). Samsung washers, ranges and every major brand, with a clear quote first and a 180-day warranty on our repairs.",
  },
  {
    slug: "severna-park",
    town: "Severna Park",
    lead: "We repair appliances in Severna Park, ZIP code 21146, in Anne Arundel County. Two of our recent Severna Park jobs were dryers packed with lint, and one was a Viking French-door refrigerator that stopped cooling.",
    description:
      "Appliance repair in Severna Park, MD (21146): dryers, refrigerators and more, from lint-clogged dryers to fridges that stop cooling. Genuine OEM parts.",
  },
];

export const getTownPage = (slug: string) => TOWN_PAGES.find((page) => page.slug === slug);

/** Town page for a town name ("Towson" or "Towson, MD"), if the town has one. */
export const townPageFor = (name: string) => TOWN_PAGES.find((page) => page.town === name.replace(", MD", ""));

export const getTownJobs = (town: string) => JOB_LOG.filter((job) => job.town === `${town}, MD`);

export const getServiceTown = (town: string) => SERVICE_TOWNS.find((t) => t.name === town) as ServiceTown;

export const townFaqs = ({ name, zips }: ServiceTown): FaqItem[] => [
  {
    question: `Do you cover all of ${name}?`,
    answer: `We cover ${name} ZIP ${zips.length > 1 ? "codes" : "code"} ${zips.join(" and ")}. If you are just outside ${zips.length > 1 ? "them" : "it"}, call us with your address and we will tell you honestly whether we can schedule a visit.`,
  },
  {
    question: `What does a service visit in ${name} cost?`,
    answer: `The service call and diagnostic fee is ${DIAGNOSTIC_FEE}, the same as everywhere we work. If you approve the repair, the fee is fully credited toward it. You get a clear quote before any work begins.`,
  },
  {
    question: `Can you come out the same day in ${name}?`,
    answer:
      "Often, yes. Same-day appointments are available when our schedule allows. Some repairs need a part ordered, which can mean a second visit.",
  },
  { question: "What warranty do you give?", answer: WARRANTY.terms },
];
