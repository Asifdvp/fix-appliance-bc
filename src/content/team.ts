import type { Technician } from "@/types";

/**
 * Byline for blog posts and job notes. The business is owner-operated, so no individual staff profiles are
 * published (client brief, 2026-10-30). TODO(BACKLOG): owner name once confirmed.
 */
export const TECHNICIANS = {
  team: { name: "Fix Appliance", role: "Appliance repair team" },
} as const satisfies Record<string, Technician>;
