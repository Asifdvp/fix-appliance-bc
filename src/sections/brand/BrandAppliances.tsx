import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { brandLabel } from "@/content/brands";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";
import type { BrandProfile } from "@/types";

/** "What we fix": one card per appliance line, linking to its service page. Row cards on phones, tiles on desktop. */
export default function BrandAppliances({ brand }: { brand: BrandProfile }) {
  return (
    <Section
      aria-labelledby="appliances-title"
      padding="pt-8 pb-10 lg:pt-4 lg:pb-14"
      containerClassName="flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        id="appliances-title"
        eyebrow="What we fix"
        title={`${brand.name} Appliances We Repair`}
        description="Pick your appliance to see common problems and how we fix it."
        className="lg:max-w-170"
      />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(230px,1fr))] lg:gap-6">
        {brand.appliances.map((slug) => {
          const service = SERVICES.find((s) => s.slug === slug);
          const app = APPLIANCE_PROBLEMS[slug];
          if (!service || !app) return null;
          return (
            <li key={slug}>
              <Link
                href={ROUTES.service(slug)}
                className="group flex h-full items-center gap-3.5 rounded-mobile-card bg-surface px-4 py-3.5 text-ink shadow-card transition-all duration-180 hover:text-ink lg:flex-col lg:items-stretch lg:gap-2.5 lg:rounded-card lg:p-5.25 lg:hover:-translate-y-0.75 lg:hover:shadow-[inset_0_0_0_1px_var(--color-line),var(--shadow-card-hover)]"
              >
                <span className="flex h-18 w-16 shrink-0 items-center justify-center rounded-field bg-surface-subtle lg:h-32.5 lg:w-auto lg:bg-transparent">
                  <Image
                    src={service.image}
                    alt=""
                    width={320}
                    height={320}
                    sizes="(min-width: 1024px) 130px, 52px"
                    className="max-h-15 w-auto max-w-13 object-contain lg:h-32.5 lg:max-h-none lg:max-w-full"
                  />
                </span>
                <span className="flex flex-1 flex-col gap-0.75 lg:gap-2.5">
                  <span className="text-base font-extrabold lg:text-lg lg:leading-6">
                    {brandLabel(brand, slug)} {app.label}
                  </span>
                  <span className="text-[13px] leading-4.5 text-ink-500">
                    <b className="font-bold text-ink-700 lg:font-normal lg:text-ink-500">{app.issue}:</b>{" "}
                    {app.issueDetail}
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-hover lg:mt-auto lg:pt-1.5 lg:text-sm">
                    See {app.label} Repair
                    <ArrowRightIcon className="size-3.75 transition-transform duration-180 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
