import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { jobCover } from "@/content/jobs";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon, MapPinIcon } from "@/shared/icons";
import { Badge } from "@/shared/ui";
import type { JobLogEntry } from "@/types";

type JobCoverCardProps = {
  job: JobLogEntry;
  /** Dark pill over the photo, e.g. the appliance (brand page) or the brand (related jobs). */
  label: string;
  /** Append the completion date to the town line. */
  showDate?: boolean;
};

/** Job teaser with one wide cover photo (falls back to the appliance image). Whole card is the link. */
export function JobCoverCard({ job, label, showDate = false }: JobCoverCardProps) {
  const cover = jobCover(job);
  const fallback = SERVICES.find((s) => s.slug === job.appliance)?.image;
  return (
    <Link
      href={ROUTES.job(job.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-mobile-card bg-surface text-ink shadow-card transition-all duration-180 hover:text-ink lg:rounded-card lg:shadow-photo lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
    >
      <span className="relative flex h-45 items-center justify-center bg-surface-muted lg:h-52.5">
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          fallback && (
            <Image src={fallback} alt="" width={320} height={320} className="h-37.5 w-auto max-w-4/5 object-contain" />
          )
        )}
        <Badge tone="ink" className="absolute top-3.5 left-3.5 bg-ink/85 px-2.5 py-1 lg:bg-ink lg:tracking-[0.4px]">
          {label}
        </Badge>
      </span>
      <span className="flex flex-1 flex-col gap-1.5 px-5 pt-4 pb-5 lg:gap-2.5 lg:p-5">
        <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 lg:font-semibold">
          <MapPinIcon className="size-3.75" />
          {showDate ? `${job.town} · ${job.date}` : job.town}
        </span>
        <span className="text-[17px] font-extrabold lg:text-base lg:leading-5.25 lg:tracking-[-0.2px]">
          {job.title}
        </span>
        <span className="text-[13px] text-ink-600 lg:leading-4.5">{job.symptom}</span>
        <span className="mt-auto inline-flex items-center gap-2 text-[15px] font-bold text-brand-hover lg:gap-1.5 lg:text-sm">
          View Job Details
          <ArrowRightIcon className="size-3.75 transition-transform duration-180 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
