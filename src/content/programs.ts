import { ROUTES } from "@/constants";
import { HeartOutlineIcon, ShieldStarIcon } from "@/shared/icons";
import type { IconComponent } from "@/types";

export type Program = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  icon: IconComponent;
  /** `solid` = brand tile with white icon, `soft` = tinted tile. */
  tone: "solid" | "soft";
};

/** Home "giving back" cards (design: Home — desktop (updated), 2026-11-05). Details live on the About page. */
export const PROGRAMS: Program[] = [
  {
    eyebrow: "Support Our Veterans",
    title: "Giving back to those who served",
    description: "Special assistance for U.S. military veterans with their appliance repairs.",
    href: `${ROUTES.about}#giving-back`,
    icon: ShieldStarIcon,
    tone: "solid",
  },
  {
    eyebrow: "Customer Loyalty Program",
    title: "Better pricing for returning customers",
    description: "Our thank-you to customers who keep choosing us.",
    href: `${ROUTES.about}#giving-back`,
    icon: HeartOutlineIcon,
    tone: "soft",
  },
];
