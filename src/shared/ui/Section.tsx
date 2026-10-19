import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type SectionTone = "surface" | "subtle" | "tint";

const TONES: Record<SectionTone, string> = {
  surface: "bg-surface",
  subtle: "bg-surface-subtle",
  tint: "bg-brand-50",
};

type SectionProps = ComponentProps<"section"> & {
  tone?: SectionTone;
  /** Vertical padding; replaces the default 48px (phone) / 56px (desktop) rhythm. */
  padding?: string;
  containerClassName?: string;
  "data-reveal"?: boolean;
};

/** Page band: alternating ground, responsive gutters, 1280px container. */
export function Section({
  tone = "surface",
  padding = "py-12 lg:py-14",
  children,
  className,
  containerClassName,
  ...rest
}: SectionProps) {
  return (
    <section className={cn("px-4 sm:px-6 lg:px-8", padding, TONES[tone], className)} {...rest}>
      <div className={cn("mx-auto w-full max-w-7xl", containerClassName)}>{children}</div>
    </section>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl", className)}>{children}</div>;
}
