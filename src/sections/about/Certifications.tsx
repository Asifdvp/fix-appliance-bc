import { CREDENTIALS } from "@/content/about";
import { Section, SectionHeader } from "@/shared/ui";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      tone="subtle"
      aria-labelledby="certifications-title"
      padding="py-12 lg:py-18"
      containerClassName="flex flex-col gap-6 lg:gap-10"
      data-reveal
    >
      <SectionHeader
        id="certifications-title"
        eyebrow="Qualifications"
        title="Our Certification"
        description="We list only the certifications we hold, and we can show the documents on request."
        className="lg:[&_h2]:leading-10.5 [&>div]:gap-2 lg:[&>div]:gap-2.5"
        descriptionClassName="leading-5.5 lg:text-base lg:leading-6.25 lg:text-ink-600"
      />
      <ul className="grid grid-cols-1 gap-3 lg:max-w-200">
        {CREDENTIALS.map(({ title, description, icon: Icon }) => (
          <li key={title} className="flex gap-3.5 rounded-mobile-card bg-surface p-4.5 shadow-card lg:gap-5 lg:p-6.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-item bg-brand-50 text-brand lg:size-12 lg:rounded-field">
              <Icon className="size-4.5" />
            </span>
            <div className="flex flex-col gap-1 lg:gap-2">
              <h3 className="text-base font-extrabold text-ink lg:text-lg lg:leading-6">{title}</h3>
              <p className="text-[13px] leading-4.75 text-pretty text-ink-600 lg:text-sm lg:leading-5.5">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
