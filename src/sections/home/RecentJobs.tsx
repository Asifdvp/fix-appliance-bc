import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { RECENT_JOBS } from "@/content/jobs";
import { ArrowRightIcon, MapPinIcon } from "@/shared/icons";
import { Badge, Section, SectionHeader, TextLink } from "@/shared/ui";
import type { Job } from "@/types";

const PHOTO_SIZES = "(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw";

function JobCard({ job }: { job: Job }) {
  const href = ROUTES.job(job.slug);
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-mobile-card bg-surface shadow-[0px_10px_30px_-5px_rgba(15,23,42,0.08)] transition-all duration-180 lg:rounded-card lg:shadow-photo lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
      <div className="relative grid h-40 grid-cols-2 gap-0.5 bg-white lg:h-57.5">
        <div className="relative overflow-hidden">
          <Image
            src={job.before}
            alt={`${job.title} — before repair`}
            fill
            sizes={PHOTO_SIZES}
            className="object-cover"
          />
          <Badge
            tone="scrim"
            className="absolute bottom-2.5 left-2.5 px-2.25 py-0.75 lg:bottom-3 lg:left-3 lg:px-2.5 lg:tracking-[0.5px]"
          >
            Before
          </Badge>
        </div>
        <div className="relative overflow-hidden">
          <Image
            src={job.after}
            alt={`${job.title} — after repair`}
            fill
            sizes={PHOTO_SIZES}
            className="object-cover"
          />
          <Badge className="absolute right-2.5 bottom-2.5 px-2.25 py-0.75 lg:right-3 lg:bottom-3 lg:px-2.5 lg:tracking-[0.5px]">
            After
          </Badge>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-5 pt-4.5 pb-5 lg:gap-3.5 lg:p-5">
        <p className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 lg:font-semibold">
          <MapPinIcon className="size-3.75" />
          {job.town}
        </p>
        <h3 className="text-[17px] font-extrabold text-ink lg:text-base lg:leading-5.25 lg:tracking-[-0.2px]">
          <Link href={href} className="text-ink after:absolute after:inset-0 hover:text-brand">
            {job.title}
          </Link>
        </h3>
        <p className="text-[13px] leading-4.25 text-ink-600">{job.symptom}</p>
        <span
          className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-hover group-hover:text-brand lg:gap-1.5 lg:text-sm"
          aria-hidden="true"
        >
          View Job Details
          <ArrowRightIcon className="size-3.75" />
        </span>
      </div>
    </li>
  );
}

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
        eyebrow="Proof of work"
        title="Recent Completed Appliance Repair Jobs"
        description="Real jobs. Real results. Real customers."
        descriptionClassName="lg:text-ink-600"
        action={<TextLink href={ROUTES.jobs}>View More Projects</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {RECENT_JOBS.map((job) => (
          <JobCard key={job.slug} job={job} />
        ))}
      </ul>
    </Section>
  );
}
