import { WARRANTY } from "@/constants";
import { COMMITMENTS, WARRANTY_TERMS } from "@/content/about";
import { CheckDisc, Eyebrow, Section } from "@/shared/ui";

export default function Warranty() {
  return (
    <Section
      id="warranty"
      aria-labelledby="warranty-title"
      padding="py-12 lg:py-16"
      containerClassName="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
      data-reveal
    >
      <div className="flex flex-col gap-3.5 rounded-card bg-brand px-5 py-7 sm:p-9 lg:gap-7 lg:rounded-hero lg:px-11 lg:pt-11 lg:pb-10">
        <div className="flex flex-col gap-3.5 lg:gap-2.5">
          <p className="text-[13px] font-bold tracking-[0.6px] text-brand-100 uppercase">Warranty</p>
          <h2
            id="warranty-title"
            className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-pretty text-white lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
          >
            {WARRANTY.title}
          </h2>
        </div>
        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {WARRANTY_TERMS.map(({ value, label, description }) => (
            <li
              key={label}
              className="flex flex-col gap-0.75 rounded-tile bg-surface px-4.5 py-4 lg:gap-1.5 lg:rounded-panel lg:p-5"
            >
              <p className="text-2xl font-extrabold text-brand lg:text-[30px] lg:leading-8.5 lg:tracking-[-0.8px] lg:text-brand-hover">
                {value}
              </p>
              <h3 className="text-[15px] font-bold text-ink lg:leading-5 lg:font-extrabold">{label}</h3>
              <p className="text-[13px] leading-4.5 text-pretty text-ink-500 lg:leading-4.75 lg:text-ink-600">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3.5 rounded-mobile-card bg-surface px-5 py-6 shadow-card sm:p-9 lg:gap-5 lg:rounded-card lg:px-9 lg:py-10">
        <div className="flex flex-col gap-3.5 lg:gap-2">
          <Eyebrow>Our commitments</Eyebrow>
          <h3 className="text-[22px] font-extrabold text-ink lg:text-2xl lg:leading-7.5 lg:tracking-[-0.4px]">
            What You Can Expect
          </h3>
        </div>
        <ul className="flex flex-col gap-3.5">
          {COMMITMENTS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-5.25 font-medium text-ink lg:gap-3 lg:leading-5.5 lg:font-semibold lg:text-ink-800"
            >
              <CheckDisc className="mt-px" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
