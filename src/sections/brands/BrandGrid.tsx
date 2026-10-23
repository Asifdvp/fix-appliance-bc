import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { BRAND_PROFILES, getBrandJobs } from "@/content/brands";
import { ArrowRightIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";
import type { BrandProfile } from "@/types";

const TIER_LABEL = { "built-in": "Built-in", everyday: "Everyday" } as const;

function jobsLabel(slug: string) {
  const count = getBrandJobs(slug).length;
  if (!count) return "All models serviced";
  return `${count} recent ${count === 1 ? "job" : "jobs"}`;
}

/** Manufacturer logo where we have one (never recoloured), otherwise a wordmark. */
function BrandMark({ brand }: { brand: BrandProfile }) {
  if (brand.logo) {
    return (
      <Image
        src={brand.logo.logo}
        alt=""
        width={brand.logo.width}
        height={brand.logo.height}
        className="h-auto max-h-6.5 w-auto max-w-30 object-contain lg:max-h-9 lg:max-w-42.5"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="text-[19px] font-extrabold tracking-[-0.4px] text-ink-800 lg:text-[26px] lg:tracking-[-0.6px]"
    >
      {brand.name}
    </span>
  );
}

export default function BrandGrid() {
  return (
    <Section
      id="brands"
      aria-labelledby="brands-title"
      padding="py-8 lg:pt-4 lg:pb-16"
      containerClassName="flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        id="brands-title"
        eyebrow="Pick your brand"
        title="Find Repairs for Your Appliance Brand"
        description="Open a brand to see the appliances we fix, the problems we see most, and recent jobs our technicians finished."
        className="lg:max-w-160"
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {BRAND_PROFILES.map((brand) => (
          <li key={brand.slug}>
            <Link
              href={ROUTES.brand(brand.slug)}
              className="group flex h-full flex-col overflow-hidden rounded-mobile-card bg-surface text-ink shadow-card transition-all duration-180 hover:text-ink lg:rounded-card lg:hover:-translate-y-0.75 lg:hover:shadow-[inset_0_0_0_1px_var(--color-line),var(--shadow-card-hover)]"
            >
              <span className="flex h-19 items-center justify-center border-b border-surface-muted bg-surface-subtle px-3 lg:h-30">
                <BrandMark brand={brand} />
              </span>
              <span className="flex flex-1 flex-col gap-1.5 px-3.5 pt-3 pb-3.5 lg:gap-2.5 lg:px-5.5 lg:pt-5 lg:pb-5.5">
                <span className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1 lg:gap-x-2">
                  <span className="text-[15px] font-extrabold lg:text-lg lg:leading-6">{brand.name}</span>
                  <span className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-bold text-ink-600 lg:px-2.5 lg:py-0.75 lg:text-xs">
                    {TIER_LABEL[brand.tier]}
                  </span>
                </span>
                <span className="text-xs leading-4 text-ink-500 lg:text-[13px] lg:leading-4.75">{brand.products}</span>
                <span className="mt-auto flex items-center justify-between gap-2 pt-1 lg:pt-2">
                  <span className="text-[11px] font-semibold text-ink-600 lg:text-[13px]">{jobsLabel(brand.slug)}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-hover">
                    <span className="hidden lg:inline">View Repairs</span>
                    <ArrowRightIcon className="size-3.75 transition-transform duration-180 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
