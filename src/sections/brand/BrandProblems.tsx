import Link from "next/link";
import { BOOK_HREF, CONTACT, HOURS, ROUTES } from "@/constants";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon } from "@/shared/icons";
import { CheckDisc, Section, SectionHeader } from "@/shared/ui";
import type { BrandProfile } from "@/types";

/**
 * The brand-specific heart of a brand page: what the brand is, the problems we see on it (from real jobs) and any
 * closing notes, beside a dark "book this brand" aside that follows the content on phones.
 *
 * Generic per-appliance problem lists are not repeated here: they live once, on the service pages the appliance cards
 * above link to, so each brand page carries mostly its own copy (2026-12-24).
 */
export default function BrandProblems({ brand }: { brand: BrandProfile }) {
  // Complements the hero's trust row (experience, OEM parts, quote, warranty) instead of repeating it.
  const promises = [
    brand.tier === "built-in" ? "Built-in units repaired in place" : "Repairs done in your home",
    HOURS.short,
    "Book online any time",
  ];

  return (
    <Section
      id="problems"
      tone="subtle"
      aria-labelledby="problems-title"
      containerClassName="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-12"
    >
      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
        <SectionHeader
          id="problems-title"
          eyebrow={`About ${brand.name} repair`}
          title={`Common ${brand.name} Problems We Fix`}
          description={brand.about}
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:gap-5">
          {brand.issues.map(({ title, text, service }) => {
            const linked = service ? SERVICES.find((s) => s.slug === service) : undefined;
            return (
              <li
                key={title}
                className="flex flex-col gap-2 rounded-callout bg-surface p-5 shadow-ring lg:rounded-panel lg:p-6"
              >
                <h3 className="text-base leading-5.5 font-extrabold text-ink lg:text-lg lg:leading-6">{title}</h3>
                <p className="text-sm leading-5.5 text-ink-500">{text}</p>
                {linked && (
                  <Link
                    href={ROUTES.service(linked.slug)}
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-1 text-sm font-bold text-brand-hover hover:text-brand lg:min-h-9"
                  >
                    {linked.repairLabel}
                    <ArrowRightIcon className="size-3.75" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        {brand.more?.map((text) => (
          <p key={text.slice(0, 40)} className="text-base leading-6.75 text-pretty text-ink-700">
            {text}
          </p>
        ))}
      </div>

      <aside
        aria-labelledby="problems-aside-title"
        className="flex flex-col gap-4 rounded-card bg-ink px-5 py-6 text-white lg:gap-4.5 lg:p-7"
      >
        <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">
          {brand.tier === "built-in" ? "Built-in appliance repair" : "Fast local service"}
        </p>
        <h3 id="problems-aside-title" className="text-[22px] leading-7 font-extrabold lg:tracking-[-0.4px]">
          Same-day visits when our schedule allows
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
