import { VALUES } from "@/content/about";
import { CheckDisc, Section, SectionHeader } from "@/shared/ui";

/** "What Sets Us Apart": what customers can count on (client brief: no comparisons with competitors). */
export default function Comparison() {
  return (
    <Section
      id="why"
      tone="subtle"
      aria-labelledby="why-title"
      padding="py-12 lg:py-16"
      containerClassName="flex max-w-270 flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="why-title"
        align="center"
        eyebrow="Why choose us"
        title="What Sets Us Apart"
        description="What you can count on every time we come to your home."
        descriptionClassName="leading-5.5 lg:leading-5.5 lg:text-ink-600"
      />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {VALUES.map(({ title, description }) => (
          <li
            key={title}
            className="flex gap-3 rounded-mobile-card bg-surface p-4.5 shadow-card lg:rounded-card lg:p-6"
          >
            <CheckDisc className="mt-px" />
            <div className="flex flex-col gap-1 lg:gap-2">
              <h3 className="text-base font-extrabold text-ink lg:text-lg lg:leading-6">{title}</h3>
              <p className="text-[13px] leading-4.75 text-pretty text-ink-600 lg:text-sm lg:leading-5.25">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
