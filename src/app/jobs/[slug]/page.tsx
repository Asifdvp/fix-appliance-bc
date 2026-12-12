import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES } from "@/constants";
import { APPLIANCE_PROBLEMS } from "@/content/brand-problems";
import { getJob, getRelatedJobs, JOB_LOG } from "@/content/jobs";
import { SERVICES } from "@/content/services";
import JobHero from "@/sections/job-detail/JobHero";
import JobWork from "@/sections/job-detail/JobWork";
import RelatedJobs from "@/sections/job-detail/RelatedJobs";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

type JobPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return JOB_LOG.map(({ slug }) => ({ slug }));
}

const headingFor = (title: string, town: string) => `${title} in ${town.replace(", MD", "")}`;

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const job = getJob((await params).slug);
  if (!job) return {};
  // Brand + appliance + problem leads the title; the town is added ("in Towson, MD", else "in Towson") when it fits 60.
  const title = [`${job.title} in ${job.town}`, `${job.title} in ${job.town.replace(", MD", "")}`, job.title].find(
    (t) => t.length <= 60,
  );
  return pageMetadata({
    title: title ?? job.title,
    description: job.summary,
    path: ROUTES.job(job.slug),
    type: "article",
    image: { url: job.cover, alt: `${headingFor(job.title, job.town)} — finished repair` },
  });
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
