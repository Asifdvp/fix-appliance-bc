import type { MapPin } from "@/types";

/** Priority communities (client brief, 2026-10-30); counties are in SERVICE_COUNTIES. */
export const SERVICE_TOWNS = [
  "Reisterstown",
  "Owings Mills",
  "Pikesville",
  "Westminster",
  "Towson",
  "Cockeysville",
  "Parkville",
  "White Marsh",
  "Severna Park",
  "And nearby areas",
];

export const MAP_HUB = "Baltimore County Central Hub";

export const MAP_PINS: MapPin[] = [
  { town: "Westminster", position: "left-1/2 top-4 -translate-x-1/2" },
  { town: "Reisterstown", position: "left-[6%] top-16.5" },
  { town: "Cockeysville", position: "right-[6%] top-16.5" },
  { town: "Owings Mills", position: "left-[6%] bottom-5" },
  { town: "Towson", position: "right-[6%] bottom-5" },
];
