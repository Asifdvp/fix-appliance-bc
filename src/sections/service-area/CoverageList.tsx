import Link from "next/link";
import { ROUTES } from "@/constants";
import { isMainTown, SERVICE_AREA_PAGE, SERVICE_COVERAGE } from "@/content/service-area";
import { townPageFor } from "@/content/town-pages";
import { cn } from "@/shared/lib/utils";
import { Section, SectionHeader } from "@/shared/ui";

const COPY = SERVICE_AREA_PAGE.coverage;

/**
 * "Every community we cover": the owner's full list (2026-12-23), one card per county plus Baltimore City.
 * Main towns are bold; a town with its own page links there. Cards flow in CSS columns so long and short lists pack
 * without gaps: one column on phones, two from `sm`, three from `lg`.
 */
export default function CoverageList() {
  return (
    <Section
      tone="subtle"
      aria-labelledby="coverage-title"
      padding="py-12 lg:py-16"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="coverage-title"
        eyebrow={COPY.eyebrow}
        title={COPY.title}
        description={COPY.description}
        className="lg:max-w-160"
      />
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 lg:gap-6">
        {SERVICE_COVERAGE.map(({ region, places }) => {
          const headingId = `coverage-${region.toLowerCase().replace(/\s+/g, "-")}`;
          return (
            <div
              key={region}
              className="mb-3 break-inside-avoid rounded-mobile-card bg-surface p-5 shadow-ring lg:mb-6 lg:rounded-card lg:p-6 lg:shadow-card"
            >
              <h3 id={headingId} className="text-base leading-6 font-extrabold text-ink lg:text-lg">
                {region}
              </h3>
              <ul aria-labelledby={headingId} className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm leading-5">
                {places.map((place) => (
                  <li key={place}>
                    <Place name={place} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Place({ name }: { name: string }) {
  const page = townPageFor(name);
  const className = cn(isMainTown(name) ? "font-bold text-ink-800" : "text-ink-600");
  return page ? (
    <Link
      href={ROUTES.town(page.slug)}
      className={cn(className, "text-brand-hover underline-offset-2 hover:underline")}
    >
      {name}
    </Link>
  ) : (
    <span className={className}>{name}</span>
  );
}
