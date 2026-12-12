import { ROUTES } from "@/constants";
import { getServiceJobs } from "@/content/jobs";
import { JobPhotoCard } from "@/sections/shared/JobPhotoCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";

type ServiceJobsProps = { slug: string; name: string };

/** Up to three real jobs for this appliance; a service without its own jobs shows related ones instead. */
export default function ServiceJobs({ slug, name }: ServiceJobsProps) {
  const { jobs, related } = getServiceJobs(slug);
  if (!jobs.length) return null;

  return (
    <Section
      id="jobs"
      tone="subtle"
      aria-labelledby="jobs-title"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="jobs-title"
        eyebrow="Real repairs in your community"
        title={related ? "Related Repair Jobs" : `Recent ${name} Repair Jobs`}
        description="Real jobs. Real results. Real customers."
        action={<TextLink href={ROUTES.jobs}>View More Projects</TextLink>}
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
