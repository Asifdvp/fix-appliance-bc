import { DIAGNOSTIC_FEE, HOURS, PARTS, WARRANTY } from "@/constants";
import type { Perk } from "@/types";
import { AwardIcon, CircleCheckIcon, ClockIcon, DollarIcon, HomeIcon, StopwatchIcon } from "@/shared/icons";

/**
 * Hero trust points (CheckList). Only verifiable claims (client brief, 2026-10-30).
 * "Licensed & Insured" is mandatory and sits right after "Locally Owned" (client, 2026-11-08).
 */
export const TRUST_POINTS = ["Locally Owned", "Licensed & Insured", "EPA 608 Certified", "Upfront Quotes", PARTS.title];

/** About band feature tiles. */
export const PERKS: Perk[] = [
  { title: "Open 7 Days", description: HOURS.short, icon: ClockIcon },
  { title: "Same-Day Appointments", description: "Available when our schedule allows", icon: StopwatchIcon },
  { title: "EPA 608 Certified", description: "Type I & Type II", icon: AwardIcon },
  { title: "Upfront Pricing", description: `${DIAGNOSTIC_FEE} call fee credited when you approve`, icon: DollarIcon },
  { title: WARRANTY.title, description: WARRANTY.short, icon: CircleCheckIcon },
  { title: "Locally Owned", description: "Serving Maryland neighbors", icon: HomeIcon },
];
