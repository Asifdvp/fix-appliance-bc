import type { Technician } from "@/types";

/** Technicians named on job pages and blog bylines. */
export const TECHNICIANS = {
  mc: { name: "Michael Carter", role: "Master Technician" },
  jw: { name: "James Whitaker", role: "Senior Technician" },
  db: { name: "Daniel Brooks", role: "Laundry Specialist" },
} as const satisfies Record<string, Technician>;
