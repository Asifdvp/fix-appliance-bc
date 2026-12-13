import { Section, SectionHeader } from "@/shared/ui";
import type { BrandProfile } from "@/types";

/** Brand-specific copy: what the brand is, what we have seen on real jobs, and its typical problems. */
export default function BrandAbout({ brand }: { brand: BrandProfile }) {
  return (
    <Section
      aria-labelledby="brand-about-title"
      padding="py-10 lg:py-14"
      containerClassName="flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        id="brand-about-title"
        eyebrow={`About ${brand.name} repair`}
        title={`What We See on ${brand.name} Appliances`}
        description={brand.about}
        className="lg:max-w-200"
      />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] lg:gap-6">
        {brand.issues.map(({ title, text }) => (
          <li
            key={title}
            className="flex flex-col gap-2 rounded-callout bg-surface-subtle p-5 shadow-ring lg:rounded-panel lg:p-6"
          >
            <h3 className="text-base leading-5.5 font-extrabold text-ink lg:text-lg lg:leading-6">{title}</h3>
            <p className="text-sm leading-5.5 text-ink-500">{text}</p>
          </li>
        ))}
      </ul>
      {brand.more?.map((text) => (
        <p key={text.slice(0, 40)} className="max-w-200 text-base leading-6.75 text-pretty text-ink-700">
          {text}
        </p>
      ))}
    </Section>
  );
}
