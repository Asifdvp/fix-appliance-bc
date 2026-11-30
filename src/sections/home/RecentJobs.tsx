import { ROUTES } from "@/constants";
import { RECENT_JOBS } from "@/content/jobs";
import { JobPhotoCard } from "@/sections/shared/JobPhotoCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";

export default function RecentJobs() {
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
        title="Recent Completed Appliance Repair Jobs"
        description="Real jobs. Real results. Real customers."
        descriptionClassName="lg:text-ink-600"
        action={<TextLink href={ROUTES.jobs}>View More Projects</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {RECENT_JOBS.map((job) => (
          <JobPhotoCard
            key={job.slug}
            slug={job.slug}
            title={job.title}
            town={job.town}
            symptom={job.symptom}
            desktopCta={false}
            photos={[
              { src: job.before, tag: "Before" },
              { src: job.after, tag: "After" },
            ]}
          />
        ))}
      </ul>
    </Section>
  );
}
