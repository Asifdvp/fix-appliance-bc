import { ROUTES } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { JobCoverCard } from "@/sections/shared/JobCoverCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";
import type { BrandProfile, JobLogEntry } from "@/types";

type BrandJobsProps = {
  brand: BrandProfile;
  jobs: JobLogEntry[];
  /** The jobs are on the same appliances, not on this brand (no job for the brand is published yet). */
  related?: boolean;
};

/**
 * "Real repairs in your community": the brand's finished jobs or, until one is published, recent jobs on the same
 * appliances. Hidden when there is neither.
 */
export default function BrandJobs({ brand, jobs, related = false }: BrandJobsProps) {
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
        title={related ? "Recent Repairs on the Same Appliances" : `Recent ${brand.name} Repair Jobs`}
        description={
          related
            ? // No article before the name: "a Amana", "a Electrolux" and "a InSinkErator" all read wrong.
              `No ${brand.name} job is published here yet. These are recent repairs on the same kinds of appliances.`
            : "Real repairs we finished in local homes."
        }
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
