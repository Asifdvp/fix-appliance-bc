import { JOB_LOG } from "@/content/jobs";
import { SERVICES } from "@/content/services";
import { JobPhotoCard } from "@/sections/shared/JobPhotoCard";
import { Section } from "@/shared/ui";

/** Every finished job as a photo card: one column on phones, two on tablets, three on desktop. */
export default function JobGrid() {
  return (
    <Section id="jobs" aria-labelledby="jobs-title" padding="pt-6 pb-12 lg:pt-4 lg:pb-16">
      <h2 id="jobs-title" className="sr-only">
        Completed repair jobs
      </h2>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {JOB_LOG.map((job) => (
          <JobPhotoCard
            key={job.slug}
            slug={job.slug}
            title={job.title}
            town={job.town}
            symptom={job.symptom}
            photos={job.photos}
            fallback={SERVICES.find((s) => s.slug === job.appliance)?.image}
          />
        ))}
      </ul>
    </Section>
  );
}
