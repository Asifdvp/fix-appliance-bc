import type { MapPin } from "@/types";

export const SERVICE_TOWNS = [
  "Reisterstown",
  "Owings Mills",
  "Randallstown",
  "Pikesville",
  "Towson",
  "Cockeysville",
  "Lutherville-Timonium",
  "Catonsville",
  "Westminster",
  "And nearby areas",
];

export const MAP_HUB = "Baltimore County Central Hub";

export const MAP_PINS: MapPin[] = [
  { town: "Westminster", position: "left-1/2 top-4 -translate-x-1/2" },
  { town: "Reisterstown", position: "left-[6%] top-16.5" },
  { town: "Cockeysville", position: "right-[6%] top-16.5" },
  { town: "Randallstown", position: "left-[6%] bottom-5" },
  { town: "Towson", position: "right-[6%] bottom-5" },
];
