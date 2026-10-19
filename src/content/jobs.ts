import type { Job } from "@/types";

export const RECENT_JOBS: Job[] = [
  {
    slug: "fridge-not-cooling",
    town: "Reisterstown, MD",
    title: "Refrigerator Not Cooling",
    symptom: "Ice melted, cabinet warm",
    before: "/images/jobs/fridge-not-cooling-before.jpg",
    after: "/images/jobs/fridge-not-cooling-after.jpg",
  },
  {
    slug: "washer-not-spinning",
    town: "Owings Mills, MD",
    title: "Washer Not Spinning",
    symptom: "Not spinning, loud error tone",
    before: "/images/jobs/washer-not-spinning-before.jpg",
    after: "/images/jobs/washer-not-spinning-after.jpg",
  },
  {
    slug: "dryer-not-heating",
    town: "Pikesville, MD",
    title: "Dryer Not Heating",
    symptom: "Drum spins, zero heat output",
    before: "/images/jobs/dryer-not-heating-before.jpg",
    after: "/images/jobs/dryer-not-heating-after.jpg",
  },
];
