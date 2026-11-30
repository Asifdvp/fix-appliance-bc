import { BOOK_HREF, CONTACT } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { SERVICES } from "@/content/services";
import { CheckDisc, Eyebrow, Section } from "@/shared/ui";
import type { BrandProfile } from "@/types";
import { ProblemTabs, type ProblemTab } from "./ProblemTabs";

/** Common problems per appliance (tabs) beside a dark "book this brand" aside; the aside follows the tabs on phones. */
export default function BrandProblems({ brand }: { brand: BrandProfile }) {
  const tabs: ProblemTab[] = brand.appliances.flatMap((slug) => {
    const service = SERVICES.find((s) => s.slug === slug);
    const app = APPLIANCE_PROBLEMS[slug];
    return service && app ? [{ slug, label: app.label, image: service.image, problems: app.problems }] : [];
  });
  const promises = [
    "Careful diagnosis and clear findings",
    `Experience with ${brand.name} appliances`,
    "Clear quote before any work begins",
    "90-day to 1-year warranty",
  ];

  return (
    <Section
      id="problems"
      tone="subtle"
      aria-labelledby="problems-title"
      containerClassName="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-12"
    >
      <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
        <div className="flex flex-col gap-2 lg:gap-1">
          <Eyebrow>Common problems</Eyebrow>
          <h2
            id="problems-title"
            className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-pretty text-ink lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
          >
            Common {brand.name} Problems We Fix
          </h2>
        </div>
        <ProblemTabs tabs={tabs} />
      </div>

      <aside
        aria-labelledby="problems-aside-title"
        className="flex flex-col gap-4 rounded-card bg-ink px-5 py-6 text-white lg:gap-4.5 lg:p-7"
      >
        <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">
          {brand.tier === "built-in" ? "Built-in appliance repair" : "Fast local service"}
        </p>
        <h3 id="problems-aside-title" className="text-[22px] leading-7 font-extrabold lg:tracking-[-0.4px]">
          Same-day visits across Baltimore County
        </h3>
        <ul className="flex flex-col gap-2.5 lg:gap-3">
          {promises.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-5.25 lg:font-semibold">
              <CheckDisc className="mt-px" />
              {item}
            </li>
          ))}
        </ul>
        <a
          href={BOOK_HREF}
          className="flex h-12 items-center justify-center rounded-full bg-brand px-5 text-[15px] font-bold text-white shadow-cta hover:bg-brand-hover hover:text-white"
        >
          Book {brand.name} Repair
        </a>
        <a
          href={CONTACT.phoneHref}
          className="flex h-12 items-center justify-center rounded-full px-5 text-[15px] font-bold text-white shadow-[inset_0_0_0_1px_var(--color-ink-700)] hover:bg-white/8 hover:text-white lg:bg-white/8 lg:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)] lg:hover:bg-white/14"
        >
          Call {CONTACT.phone}
        </a>
      </aside>
    </Section>
  );
}
