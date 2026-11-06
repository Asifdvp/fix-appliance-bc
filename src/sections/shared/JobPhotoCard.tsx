import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { ArrowRightIcon, MapPinIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import type { JobPhoto } from "@/types";
import { PHOTO_TAG_CLASS, photoAlt } from "./photoTags";

const PHOTO_SIZES = "(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw";
const TAG =
  "absolute bottom-2.5 rounded-full px-2.25 py-0.75 text-[11px] leading-3.75 font-extrabold tracking-[0.5px] text-white uppercase lg:bottom-3 lg:px-2.5 lg:text-xs";

type JobPhotoCardProps = {
  slug: string;
  title: string;
  town: string;
  symptom: string;
  /** First and last photos are shown side by side; one photo fills the strip. */
  photos: JobPhoto[];
  /** Appliance image shown when a job has no photos yet. */
  fallback?: string;
  /** Show the "View Job Details" cue on desktop too (the Home design drops it from `lg`). */
  desktopCta?: boolean;
};

/** Job teaser with a two-photo strip (e.g. Before | After). The title link covers the whole card. */
export function JobPhotoCard({ slug, title, town, symptom, photos, fallback, desktopCta = true }: JobPhotoCardProps) {
  const shown = photos.length > 1 ? [photos[0], photos[photos.length - 1]] : photos;
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-mobile-card bg-surface shadow-[0px_10px_30px_-5px_rgba(15,23,42,0.08)] transition-all duration-180 lg:rounded-card lg:shadow-photo lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
      <div className={cn("relative grid h-40 gap-0.5 bg-white lg:h-57.5", shown.length > 1 && "grid-cols-2")}>
        {shown.map((photo, i) => (
          <div key={`${photo.src}-${i}`} className="relative overflow-hidden">
            <Image src={photo.src} alt={photoAlt(title, photo)} fill sizes={PHOTO_SIZES} className="object-cover" />
            <span
              className={cn(TAG, PHOTO_TAG_CLASS[photo.tag], i === 0 ? "left-2.5 lg:left-3" : "right-2.5 lg:right-3")}
            >
              {photo.tag}
            </span>
          </div>
        ))}
        {!shown.length && fallback && (
          <div className="flex items-center justify-center bg-surface-muted">
            <Image src={fallback} alt="" width={320} height={320} className="h-32 w-auto object-contain lg:h-40" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 px-5 pt-4.5 pb-5 lg:gap-3.5 lg:p-5">
        <p className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 lg:font-semibold">
          <MapPinIcon className="size-3.75" />
          {town}
        </p>
        <h3 className="text-[17px] font-extrabold text-ink lg:text-base lg:leading-5.25 lg:tracking-[-0.2px]">
          <Link href={ROUTES.job(slug)} className="text-ink after:absolute after:inset-0 hover:text-brand">
            {title}
          </Link>
        </h3>
        <p className="text-[13px] leading-4.25 text-ink-600">{symptom}</p>
        <span
          className={cn(
            "inline-flex items-center gap-2 text-[15px] font-bold text-brand-hover group-hover:text-brand lg:gap-1.5 lg:text-sm",
            !desktopCta && "lg:hidden",
          )}
          aria-hidden="true"
        >
          View Job Details
          <ArrowRightIcon className="size-3.75" />
        </span>
      </div>
    </li>
  );
}
