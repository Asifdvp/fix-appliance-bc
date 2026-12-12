import { JOB_FILTERS, JOB_LOG } from "@/content/jobs";
import { Section } from "@/shared/ui";
import { type JobCardData, JobFilterGrid } from "./JobFilterGrid";

const groupOf = (appliance: string) => JOB_FILTERS.find((f) => f.appliances.includes(appliance))?.id ?? "other";

/** Every finished job as a photo card, filterable by appliance: one column on phones, two on tablets, three on desktop. */
export default function JobGrid() {
  const jobs: JobCardData[] = JOB_LOG.map(({ slug, title, town, symptom, photos, appliance }) => ({
    slug,
    title,
    town,
    symptom,
    photos,
    group: groupOf(appliance),
  }));
  const filters = JOB_FILTERS.map(({ id, label }) => ({
    id,
    label,
    count: jobs.filter((job) => job.group === id).length,
  })).filter((f) => f.count > 0);

  return (
    <Section id="jobs" aria-labelledby="jobs-title" padding="pt-6 pb-12 lg:pt-4 lg:pb-16">
      <h2 id="jobs-title" className="sr-only">
        Completed repair jobs
      </h2>
      <JobFilterGrid filters={filters} jobs={jobs} />
    </Section>
  );
}
