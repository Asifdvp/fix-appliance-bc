import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { getJob, getRelatedJobs, JOB_LOG } from "@/content/jobs";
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

// TODO(BACKLOG): canonical URL, OpenGraph URL/image and JSON-LD once the domain is known.
export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const job = getJob((await params).slug);
  if (!job) return {};
  return {
    // The title template appends the business name, which already carries the region.
    title: job.title,
    description: job.summary,
    openGraph: {
      title: headingFor(job.title, job.town),
      description: job.summary,
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
    },
  };
}

export default async function JobPage({ params }: JobPageProps) {
  const job = getJob((await params).slug);
  if (!job) notFound();

  const appliance = APPLIANCE_PROBLEMS[job.appliance]?.singular ?? job.appliance;
  const service = SERVICES.find((s) => s.slug === job.appliance);

  return (
    <>
      <JobHero job={job} heading={headingFor(job.title, job.town)} appliance={appliance} />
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
