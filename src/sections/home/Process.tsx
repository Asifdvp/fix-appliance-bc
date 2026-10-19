import { STEPS } from "@/content/steps";
import { ChevronRightIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { Section, SectionHeader } from "@/shared/ui";
import type { Tone } from "@/types";

const TAG_TONES: Record<Tone, string> = {
  blue: "bg-brand-100/80 text-brand-ink",
  amber: "bg-amber-soft/80 text-amber-ink",
  green: "bg-success-100/80 text-success",
};

/** Connector chevrons sit between the four columns (25%, 50%, 75%). */
const CONNECTOR_STOPS = ["left-1/4", "left-1/2", "left-3/4"];

export default function Process() {
  return (
    <Section
      id="process"
      aria-labelledby="process-title"
      padding="py-14"
      containerClassName="flex flex-col gap-8 lg:gap-10"
      data-reveal
    >
      <SectionHeader
        id="process-title"
        align="center"
        eyebrow="Straightforward experience"
        title="Our Simple 4-Step Process"
        description="Get your appliance working like new again — in just four seamless steps."
      />
      <div className="relative">
        <div aria-hidden="true" className="hidden lg:block">
          <span className="pointer-events-none absolute inset-x-[12.5%] top-7 border-t-2 border-dashed border-brand-200" />
          {CONNECTOR_STOPS.map((stop) => (
            <span
              key={stop}
              className={cn(
                "pointer-events-none absolute top-7 z-0 flex size-6 -translate-1/2 items-center justify-center rounded-full bg-surface text-brand shadow-[inset_0_0_0_1px_var(--color-brand-200),0px_2px_6px_-1px_rgba(15,23,42,0.08)]",
                stop,
              )}
            >
              <ChevronRightIcon className="size-3.25" />
            </span>
          ))}
        </div>
        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map(({ label, title, description, tag, tone, icon: Icon }) => (
            <li key={title} className="relative z-10 flex flex-col items-center gap-2 text-center lg:gap-2.5">
              <span className="flex size-14 items-center justify-center rounded-tile bg-surface text-brand shadow-card">
                <Icon className="size-6.5" />
              </span>
              <span className="text-xs font-extrabold tracking-[1.2px] text-ink-400 uppercase lg:tracking-[1px]">
                {label}
              </span>
              <h3 className="text-xl font-extrabold text-ink lg:text-lg">{title}</h3>
              <p className="max-w-85 text-sm leading-4.75 text-ink-600 lg:text-[13px] lg:leading-4.5 lg:text-ink-500">
                {description}
              </p>
              <span className={cn("mt-1 rounded-full px-3 py-1 text-[13px] font-bold lg:mt-0", TAG_TONES[tone])}>
                {tag}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
