import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type SectionHeaderProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  /** Link or pill shown bottom-right on desktop, under the copy on phones. */
  action?: ReactNode;
  align?: "split" | "center";
  className?: string;
  descriptionClassName?: string;
};

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("text-[13px] font-bold tracking-[0.6px] text-brand-ink uppercase", className)}>{children}</span>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  action,
  align = "split",
  className,
  descriptionClassName,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-3.5",
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between lg:gap-8",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-1.5 lg:gap-1", centered && "items-center gap-2 lg:gap-2")}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-ink lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "text-[15px] leading-5.25 text-ink-600 lg:text-sm lg:leading-5 lg:text-ink-500",
              descriptionClassName,
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
