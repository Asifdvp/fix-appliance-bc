import { WARRANTY } from "@/constants";
import type { Perk } from "@/types";
import { AwardIcon, CircleCheckIcon, DollarIcon, HomeIcon, ShieldCheckIcon, StopwatchIcon } from "@/shared/icons";

/** Hero trust points (CheckList). Only verifiable claims (client brief, 2026-10-30). */
export const TRUST_POINTS = ["Locally Owned", "EPA 608 Certified", "Upfront Quotes", "Same-Day Appointments"];

/** About band feature tiles. */
export const PERKS: Perk[] = [
  { title: "Free Warranty Repairs", description: "Covered repairs at no extra charge", icon: ShieldCheckIcon },
  { title: "Same-Day Appointments", description: "Available when our schedule allows", icon: StopwatchIcon },
  { title: "EPA 608 Certified", description: "Type I & Type II", icon: AwardIcon },
  { title: "Upfront Pricing", description: "Clear quote before any repair", icon: DollarIcon },
  { title: WARRANTY.title, description: "Depending on repair and brand", icon: CircleCheckIcon },
  { title: "Locally Owned", description: "Serving Maryland neighbors", icon: HomeIcon },
];
