import { ROUTES } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { brandLabel, getBrand } from "@/content/brands";
import { JobCoverCard } from "@/sections/shared/JobCoverCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";
import type { JobLogEntry } from "@/types";

const labelFor = (job: JobLogEntry) => {
  const brand = getBrand(job.brand);
  return brand ? brandLabel(brand, job.appliance) : (APPLIANCE_PROBLEMS[job.appliance]?.singular ?? job.appliance);
};

/** "Keep looking": three jobs with the same brand or appliance first. */
export default function RelatedJobs({ jobs }: { jobs: JobLogEntry[] }) {
  return (
    <Section tone="tint" aria-labelledby="related-title" containerClassName="flex flex-col gap-6 lg:gap-8" data-reveal>
      <SectionHeader
        id="related-title"
        eyebrow="Keep looking"
        title="Related Repair Jobs"
        action={<TextLink href={ROUTES.jobs}>View All Recent Jobs</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <li key={job.slug} className="sm:last:odd:col-span-2 lg:last:odd:col-span-1">
            <JobCoverCard job={job} label={labelFor(job)} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
