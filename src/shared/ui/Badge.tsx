import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

export type BadgeTone = "brand" | "amber" | "green" | "ink" | "scrim";

const TONES: Record<BadgeTone, string> = {
  brand: "bg-brand",
  amber: "bg-amber",
  green: "bg-success-bright",
  ink: "bg-ink",
  scrim: "bg-ink/75",
};

type BadgeProps = {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
};

/** Solid UPPERCASE pill label (design: Badge). */
export function Badge({ tone = "brand", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-[11px] leading-3.75 font-extrabold tracking-[0.5px] text-white uppercase lg:text-xs lg:tracking-[0.25px]",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Grey symptom chip. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-surface-muted px-2.5 py-1.25 text-[13px] font-semibold text-ink-700 lg:py-1 lg:text-xs">
      {children}
    </span>
  );
}
