import Link from "next/link";
import { PROGRAMS } from "@/content/programs";
import { cn } from "@/shared/lib/utils";
import { Section } from "@/shared/ui";

/** Veterans and loyalty programs: 320px-basis cards that sit side by side once both fit (design: `flex: 1 1 320px`). */
export default function GivingBack() {
  return (
    <Section
      id="giving-back"
      tone="subtle"
      aria-label="Customer programs"
      padding="py-8 lg:py-10"
      containerClassName="flex flex-wrap gap-3 md:gap-5"
      data-reveal
    >
      {PROGRAMS.map(({ eyebrow, title, description, href, icon: Icon, tone }) => (
        <Link
          key={eyebrow}
          href={href}
          className="group flex grow basis-80 items-center gap-4 rounded-panel bg-surface px-5 py-4.5 text-ink shadow-card transition-all duration-180 hover:text-ink lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
        >
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-field",
              tone === "solid" ? "bg-brand text-white" : "bg-brand-50 text-brand",
            )}
          >
            <Icon className="size-5.5" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.75">
            <span className="text-xs font-extrabold tracking-[0.6px] text-brand-ink uppercase">{eyebrow}</span>
            <span className="text-base leading-[1.3] font-extrabold">{title}</span>
            <span className="text-[13px] leading-[1.5] text-ink-500">{description}</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden shrink-0 text-sm font-bold whitespace-nowrap text-brand-hover group-hover:text-brand lg:inline"
          >
            Learn more →
          </span>
        </Link>
      ))}
    </Section>
  );
}
