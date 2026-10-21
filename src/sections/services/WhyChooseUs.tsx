import { PERKS } from "@/content/perks";
import { Section, SectionHeader } from "@/shared/ui";

export default function WhyChooseUs() {
  return (
    <Section id="why" aria-labelledby="why-title" containerClassName="flex flex-col gap-6 lg:gap-8" data-reveal>
      <SectionHeader
        id="why-title"
        align="center"
        eyebrow="Why choose us"
        title="A Local Company You Can Trust"
        description="We take pride in honest work, quality repairs, and treating every customer like a neighbor."
        descriptionClassName="leading-5.5 lg:max-w-155 lg:leading-5.5 lg:text-ink-600"
      />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {PERKS.map(({ title, description, icon: Icon }) => (
          <li
            key={title}
            className="flex items-center gap-3.5 rounded-tile bg-surface px-4 py-3.5 shadow-ring lg:gap-3 lg:rounded-panel lg:px-5.5 lg:py-5 lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand lg:size-11 lg:bg-brand-100 lg:text-brand-hover">
              <Icon className="size-4.25" />
            </span>
            <span className="flex flex-col gap-px lg:gap-0">
              <span className="text-[15px] font-bold text-ink lg:text-base lg:leading-5.5 lg:font-extrabold">
                {title}
              </span>
              <span className="text-[13px] text-ink-500 lg:text-sm lg:leading-4.75">{description}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
