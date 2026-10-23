import Link from "next/link";
import { ROUTES } from "@/constants";
import { BRAND_PROFILES } from "@/content/brands";
import { ArrowRightIcon } from "@/shared/icons";
import { Section } from "@/shared/ui";

/** Pill links to every other brand page (internal linking between brands). */
export default function OtherBrands({ current }: { current: string }) {
  return (
    <Section
      aria-labelledby="other-brands-title"
      padding="py-12 lg:pt-14 lg:pb-16"
      containerClassName="flex flex-col gap-4 lg:gap-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="other-brands-title"
          className="text-[22px] font-extrabold text-ink lg:text-[26px] lg:leading-8 lg:tracking-[-0.5px]"
        >
          Other Brands We Repair
        </h2>
        <Link
          href={ROUTES.brands}
          aria-label="View all brands"
          className="inline-flex min-h-11 items-center text-sm font-bold"
        >
          <span className="lg:hidden">View all</span>
          <span className="hidden lg:inline">View All Brands</span>
        </Link>
      </div>
      <ul className="flex flex-wrap gap-2 lg:gap-2.5">
        {BRAND_PROFILES.filter((b) => b.slug !== current).map((b) => (
          <li key={b.slug}>
            <Link
              href={ROUTES.brand(b.slug)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface-muted px-3.5 py-2.25 text-sm font-semibold text-ink-700 transition-colors duration-180 hover:bg-brand-50 hover:text-brand-hover lg:px-4.5 lg:py-2.5"
            >
              {b.name}
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
