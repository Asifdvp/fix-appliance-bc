import { ROUTES } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { JobCoverCard } from "@/sections/shared/JobCoverCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";
import type { BrandProfile, JobLogEntry } from "@/types";

type BrandJobsProps = { brand: BrandProfile; jobs: JobLogEntry[] };

/**
 * "Real repairs in your community": the brand's own finished jobs. Hidden until the brand has one; jobs on other
 * brands are not shown in its place (pre-deploy audit, 2026-12-27).
 */
export default function BrandJobs({ brand, jobs }: BrandJobsProps) {
  if (!jobs.length) return null;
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
        eyebrow="Real repairs in your community"
        title={`Recent ${brand.name} Repair Jobs`}
        description="Real repairs we finished in local homes."
        action={<TextLink href={ROUTES.jobs}>View All Recent Jobs</TextLink>}
        className="[&_h2]:text-pretty"
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {jobs.map((job) => (
          <li key={job.slug}>
            <JobCoverCard job={job} label={APPLIANCE_PROBLEMS[job.appliance]?.singular ?? job.appliance} showDate />
          </li>
        ))}
      </ul>
    </Section>
  );
}
