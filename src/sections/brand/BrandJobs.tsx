import { BOOK_HREF, ROUTES } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { JobCoverCard } from "@/sections/shared/JobCoverCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";
import type { BrandProfile, JobLogEntry } from "@/types";

type BrandJobsProps = { brand: BrandProfile; jobs: JobLogEntry[] };

/** "Proof of work": the brand's finished jobs, or an empty state that still offers booking. */
export default function BrandJobs({ brand, jobs }: BrandJobsProps) {
  return (
    <Section
      id="jobs"
      tone="tint"
      aria-labelledby="jobs-title"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="jobs-title"
        eyebrow="Proof of work"
        title={`Recent ${brand.name} Repair Jobs`}
        description="Real repairs our technicians finished in local homes."
        action={<TextLink href={ROUTES.jobs}>View All Recent Jobs</TextLink>}
        className="[&_h2]:text-pretty"
      />
      {jobs.length ? (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jobs.map((job) => (
            <li key={job.slug}>
              <JobCoverCard job={job} label={APPLIANCE_PROBLEMS[job.appliance]?.singular ?? job.appliance} showDate />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-4 rounded-card bg-surface px-5 py-6 shadow-[inset_0_0_0_1px_var(--color-brand-100)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8 lg:px-8 lg:py-7">
          <p className="flex max-w-155 flex-col gap-1">
            <span className="text-lg font-extrabold text-ink">No {brand.name} job photos published yet</span>
            <span className="text-sm leading-5.25 text-ink-600">
              We repair this brand every week. Job photos will appear here as our technicians add them.
            </span>
          </p>
          <a
            href={BOOK_HREF}
            className="inline-flex h-11 items-center justify-center self-start rounded-full bg-brand px-5.5 text-sm font-bold text-white hover:bg-brand-hover hover:text-white sm:self-auto"
          >
            Book a Repair
          </a>
        </div>
      )}
    </Section>
  );
}
