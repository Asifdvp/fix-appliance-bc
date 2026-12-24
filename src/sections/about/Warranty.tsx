import { ROUTES, WARRANTY } from "@/constants";
import { COMMITMENTS, WARRANTY_TERMS } from "@/content/about";
import { CheckDisc, Eyebrow, Section, TextLink } from "@/shared/ui";

export default function Warranty() {
  return (
    <Section
      id="warranty"
      aria-labelledby="warranty-title"
      padding="py-12 lg:py-18"
      containerClassName="grid gap-6 lg:grid-cols-2 lg:gap-8"
      data-reveal
    >
      <div className="flex flex-col gap-3.5 rounded-card bg-brand px-5 py-7 sm:p-9 lg:gap-4 lg:rounded-hero lg:px-8 lg:py-9">
        <p className="text-[13px] font-bold tracking-[0.6px] text-brand-100 uppercase">Warranty</p>
        <h2
          id="warranty-title"
          className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-pretty text-white lg:text-4xl lg:leading-10.5 lg:tracking-[-0.9px]"
        >
          {WARRANTY.title}
        </h2>
        <ul className="flex flex-col gap-3.5 lg:gap-4">
          {WARRANTY_TERMS.map(({ title, description }) => (
            <li
              key={title}
              className="flex flex-col gap-1.5 rounded-tile bg-surface px-4.5 py-4 lg:rounded-callout lg:px-5 lg:py-4.5"
            >
              <h3 className="text-[15px] font-bold text-ink lg:text-base">{title}</h3>
              <p className="text-[13px] leading-4.75 text-pretty text-ink-600 lg:text-sm lg:leading-5.25">
                {description}
              </p>
            </li>
          ))}
        </ul>
        {/* The full terms, exclusions and how to claim live on /warranty (2026-12-24). */}
        <TextLink
          href={ROUTES.warranty}
          className="self-start text-white hover:text-brand-100 focus-visible:outline-white"
        >
          Full warranty terms
        </TextLink>
      </div>

      <div className="flex flex-col gap-3.5 rounded-mobile-card bg-surface px-5 py-6 shadow-card sm:p-9 lg:gap-4 lg:px-8 lg:py-9">
        <div className="flex flex-col gap-3.5 lg:gap-4">
          <Eyebrow>How we work</Eyebrow>
          <h3 className="text-[22px] font-extrabold text-ink lg:text-[28px] lg:tracking-[-0.6px]">
            What You Can Expect
          </h3>
        </div>
        <ul className="flex flex-col gap-3.5 lg:gap-4">
          {COMMITMENTS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-5.25 font-medium text-ink lg:gap-3 lg:text-base lg:leading-6 lg:font-normal"
            >
              <CheckDisc className="mt-px lg:size-5.5" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
