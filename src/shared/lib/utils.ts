import { extendTailwindMerge } from "tailwind-merge";

/** tailwind-merge aware of the custom radius and shadow tokens declared in globals.css. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["icon", "item", "field", "tile", "callout", "panel", "mobile-card", "card", "hero"],
      shadow: [
        "ring",
        "card",
        "card-hover",
        "photo",
        "cta",
        "focus",
        "menu",
        "header",
        "float",
        "modal",
        "callout",
        "pin",
        "bar",
        "drawer",
      ],
    },
  },
});

/** Joins class names and resolves conflicting Tailwind utilities (last one wins). */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

/** "Michael Carter" → "MC" (avatar placeholders). */
export const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");
