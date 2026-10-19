import type { Perk } from "@/types";
import { AwardIcon, CircleCheckIcon, DollarIcon, HomeIcon, ShieldCheckIcon, StopwatchIcon } from "@/shared/icons";

/** Hero trust points (CheckList). */
export const TRUST_POINTS = ["Same-Day Service", "Licensed & Insured", "EPA 608 & 609 Certified", "Locally Owned"];

/** About band feature tiles. */
export const PERKS: Perk[] = [
  { title: "Licensed & Insured", description: "For complete peace of mind", icon: ShieldCheckIcon },
  { title: "Same-Day Service", description: "Prompt arrival when available", icon: StopwatchIcon },
  { title: "EPA 608 & 609", description: "Certified master technician", icon: AwardIcon },
  { title: "Upfront Pricing", description: "Transparent quote before repair", icon: DollarIcon },
  { title: "90-Day to 1-Yr Warranty", description: "Parts & labor guaranteed", icon: CircleCheckIcon },
  { title: "Locally Owned", description: "Serving Maryland neighbors", icon: HomeIcon },
];
