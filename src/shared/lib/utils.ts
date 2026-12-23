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

/** ["A", "B", "C"] → "A, B and C": the site's list style, without a serial comma. */
export const joinList = (items: readonly string[], conjunction: "and" | "or" = "and") =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;

/** "Michael Carter" → "MC" (avatar placeholders). */
export const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");
