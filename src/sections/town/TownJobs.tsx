import { ROUTES } from "@/constants";
import { JobPhotoCard } from "@/sections/shared/JobPhotoCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";
import type { JobLogEntry } from "@/types";

type TownJobsProps = { town: string; jobs: JobLogEntry[] };

/** Every real job done in this town: the content that makes a town page more than a template. */
export default function TownJobs({ town, jobs }: TownJobsProps) {
  if (!jobs.length) return null;
  return (
    <Section
      id="jobs"
      tone="subtle"
      aria-labelledby="town-jobs-title"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="town-jobs-title"
        eyebrow={`Real repairs in ${town}`}
        title={`Recent Appliance Repairs in ${town}`}
        description={`${jobs.length} finished jobs in ${town}, with photos and what we found.`}
        action={<TextLink href={ROUTES.jobs}>All Recent Jobs</TextLink>}
        className="[&_h2]:text-pretty"
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <JobPhotoCard
            key={job.slug}
            slug={job.slug}
            title={job.title}
            town={job.town}
            symptom={job.symptom}
            photos={job.photos}
          />
        ))}
      </ul>
    </Section>
  );
}
