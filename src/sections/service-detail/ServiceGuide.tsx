import { SERVICE_GUIDES } from "@/content/service-guides";
import { CheckDisc, Section } from "@/shared/ui";

/** Long-form copy under the problem list: where we work, brand notes, type-specific repairs, repair or replace. */
export default function ServiceGuide({ slug }: { slug: string }) {
  const sections = SERVICE_GUIDES[slug];
  if (!sections?.length) return null;
  return (
    <Section
      aria-label="Repair details"
      padding="py-12 lg:py-16"
      containerClassName="grid gap-10 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-12"
    >
      {sections.map(({ heading, paragraphs, list }, i) => {
        const id = `guide-${i + 1}`;
        return (
          <section key={heading} aria-labelledby={id} className="flex flex-col gap-3.5" data-reveal>
            <h2
              id={id}
              className="text-[22px] leading-7 font-extrabold tracking-[-0.4px] text-pretty text-ink lg:text-[26px] lg:leading-8 lg:tracking-[-0.5px]"
            >
              {heading}
            </h2>
            {paragraphs.map((text) => (
              <p key={text.slice(0, 40)} className="text-base leading-6.75 text-pretty text-ink-700">
                {text}
              </p>
            ))}
            {list && (
              <ul className="flex flex-col gap-2.5">
                {list.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-6 text-ink-700">
                    <CheckDisc className="mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </Section>
  );
}
