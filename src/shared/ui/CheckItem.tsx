import type { ReactNode } from "react";
import { CheckIcon, StarIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";

/** Trust statement led by a round check disc (design: CheckList, light variant). */
export function CheckItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 text-[15px] font-medium text-ink-800 lg:gap-2.5 lg:text-sm lg:font-semibold",
        className,
      )}
    >
      <span className="flex size-5.5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-hover">
        <CheckIcon className="size-3.25" />
      </span>
      {children}
    </li>
  );
}

/** Solid brand disc with a white check (dark CheckList variant, comparison and commitment lists). */
export function CheckDisc({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white", className)}
    >
      <CheckIcon className="size-3" strokeWidth={2.8} />
    </span>
  );
}

type StarsProps = {
  className?: string;
  /** Icon size utility, e.g. "size-3.5" */
  size?: string;
};

/** Five solid rating stars; the rating itself is announced by surrounding text. */
export function Stars({ className, size = "size-3.5" }: StarsProps) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-star", className)} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={size} />
      ))}
    </span>
  );
}
