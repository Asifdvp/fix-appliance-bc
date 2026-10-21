import { CREDENTIALS } from "@/content/about";
import { Section, SectionHeader } from "@/shared/ui";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      tone="subtle"
      aria-labelledby="certifications-title"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="certifications-title"
        eyebrow="Certifications & licenses"
        title="Credentials You Can Verify"
        description="Every technician on our team carries current certifications. License and certificate numbers are listed so you can check them yourself."
        descriptionClassName="leading-5.5 lg:max-w-160 lg:leading-5.5 lg:text-ink-600"
      />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {CREDENTIALS.map(({ title, description, proof, icon: Icon }) => (
          <li
            key={title}
            className="flex gap-3.5 rounded-mobile-card bg-surface p-4.5 shadow-card lg:flex-col lg:rounded-card lg:p-6 lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-item bg-brand-50 text-brand lg:size-12 lg:rounded-field lg:bg-brand-100 lg:text-brand-hover">
              <Icon className="size-5 lg:size-6" />
            </span>
            <div className="flex flex-1 flex-col gap-1 lg:gap-3.5">
              <h3 className="text-base font-extrabold text-ink lg:text-lg lg:leading-6">{title}</h3>
              <p className="text-[13px] leading-4.75 text-pretty text-ink-600 lg:text-sm lg:leading-5.25">
                {description}
              </p>
              <p className="mt-1 text-xs font-bold text-ink-700 lg:mt-auto lg:border-t lg:border-surface-muted lg:pt-3 lg:text-[13px] lg:text-ink-500">
                {proof}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
