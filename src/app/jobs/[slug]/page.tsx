import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { getJob, getRelatedJobs, JOB_LOG, jobCover } from "@/content/jobs";
import { SERVICES } from "@/content/services";
import JobHero from "@/sections/job-detail/JobHero";
import JobWork from "@/sections/job-detail/JobWork";
import RelatedJobs from "@/sections/job-detail/RelatedJobs";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

type JobPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return JOB_LOG.map(({ slug }) => ({ slug }));
}

const headingFor = (title: string, town: string) => `${title} in ${town.replace(", MD", "")}`;

// TODO(BACKLOG): canonical URL, OpenGraph and JSON-LD once the domain is known.
export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const job = getJob((await params).slug);
  if (!job) return {};
  return {
    title: headingFor(job.title, job.town),
    description: `${job.repair} Completed in ${job.town} by our technicians.`,
  };
}

export default async function JobPage({ params }: JobPageProps) {
  const job = getJob((await params).slug);
  if (!job) notFound();

  const appliance = APPLIANCE_PROBLEMS[job.appliance]?.singular ?? job.appliance;
  const service = SERVICES.find((s) => s.slug === job.appliance);

  return (
    <>
      <JobHero
        job={job}
        heading={headingFor(job.title, job.town)}
        cover={jobCover(job) ?? "/images/photos/hero-technician-washer.jpg"}
        appliance={appliance}
      />
      <JobWork job={job} bookingLabel={service?.bookingLabel} />
      <RelatedJobs jobs={getRelatedJobs(job)} />
      <CtaBanner
        id="job-cta-title"
        title={`Same Problem With Your ${appliance}?`}
        description="Same-day appointments when available. A clear quote before any work begins, no surprises."
        className="lg:pt-14"
      />
      <RevealOnScroll />
    </>
  );
}
