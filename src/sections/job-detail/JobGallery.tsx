"use client";

import Image from "next/image";
import { useState } from "react";
import { PHOTO_TAG_CLASS, PHOTO_TAG_ORDER, photoAlt } from "@/sections/shared/photoTags";
import { cn } from "@/shared/lib/utils";
import type { JobPhoto, JobPhotoTag } from "@/types";

const TAG = "rounded-full font-extrabold tracking-[0.5px] text-white uppercase";

/** Large photo with tag + caption, optional tag filter chips and thumbnails (design: Job Detail gallery). */
export function JobGallery({ title, photos }: { title: string; photos: JobPhoto[] }) {
  const [filter, setFilter] = useState<JobPhotoTag | "all">("all");
  const [selected, setSelected] = useState(0);

  const tags = PHOTO_TAG_ORDER.filter((tag) => photos.some((p) => p.tag === tag));
  const visible = photos.filter((p) => filter === "all" || p.tag === filter);
  const index = Math.min(selected, visible.length - 1);
  const main = visible[index];
  if (!main) return null;

  const filters: { id: JobPhotoTag | "all"; label: string; count: number }[] = [
    { id: "all", label: "All", count: photos.length },
    ...tags.map((tag) => ({ id: tag, label: tag, count: photos.filter((p) => p.tag === tag).length })),
  ];

  return (
    <div className="flex flex-col gap-3.5">
      {tags.length > 1 && (
        <div
          role="group"
          aria-label="Filter photos by stage"
          className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 py-1.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:p-0"
        >
          {filters.map(({ id, label, count }) => {
            const on = id === filter;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(id);
                  setSelected(0);
                }}
                className={cn(
                  "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm whitespace-nowrap transition-all duration-180",
                  on
                    ? "bg-brand font-bold text-white shadow-cta"
                    : "bg-surface-muted font-semibold text-ink-700 hover:text-brand-hover",
                )}
              >
                {label}
                <span
                  className={cn(
                    "rounded-full px-2 py-px text-xs font-extrabold",
                    on ? "bg-white text-brand-hover" : "bg-line text-ink-600",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <figure className="relative h-85 overflow-hidden rounded-mobile-card bg-ink shadow-photo lg:h-110 lg:rounded-card">
        {/* Job photos are mostly portrait phone shots: show the whole photo over a blurred copy of itself
            (same src and sizes, so the browser loads it once). */}
        <Image
          key={`backdrop-${main.src}`}
          src={main.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 860px, 100vw"
          className="scale-110 object-cover opacity-50 blur-2xl"
        />
        <Image
          key={main.src + index}
          src={main.src}
          alt={photoAlt(title, main)}
          fill
          sizes="(min-width: 1024px) 860px, 100vw"
          className="object-contain"
        />
        <figcaption
          aria-live="polite"
          className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 bg-linear-to-b from-night/0 to-night/80 px-4 pt-10 pb-4 sm:inset-x-4 sm:bottom-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:bg-none sm:p-0"
        >
          <span className={cn(TAG, PHOTO_TAG_CLASS[main.tag], "px-2.5 py-1 text-[11px] sm:px-3 sm:py-1.25 sm:text-xs")}>
            {main.tag}
          </span>
          {main.caption && (
            <span className="text-sm font-semibold text-white sm:max-w-[70%] sm:rounded-item sm:bg-ink/75 sm:px-3 sm:py-1.5 sm:text-[13px] sm:leading-4.5">
              {main.caption}
            </span>
          )}
        </figcaption>
      </figure>

      {visible.length > 1 && (
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(140px,1fr))] lg:gap-3">
          {visible.map((photo, i) => {
            const on = i === index;
            return (
              <li key={photo.src + i}>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`Show photo ${i + 1}: ${photo.tag}${photo.caption ? `, ${photo.caption}` : ""}`}
                  onClick={() => setSelected(i)}
                  className={cn(
                    "relative block h-21 w-full cursor-pointer overflow-hidden rounded-field bg-surface-muted transition-opacity duration-180 lg:h-27.5 lg:rounded-tile",
                    !on && "[&_img]:opacity-80 hover:[&_img]:opacity-100 lg:[&_img]:opacity-100",
                  )}
                >
                  <Image src={photo.src} alt="" fill sizes="160px" className="object-cover" />
                  {/* Ring sits above the photo (an inset shadow on the button would be covered by it). */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 rounded-[inherit]",
                      on ? "shadow-[inset_0_0_0_3px_var(--color-brand)]" : "lg:shadow-ring",
                    )}
                  />
                  <span
                    className={cn(
                      TAG,
                      PHOTO_TAG_CLASS[photo.tag],
                      "absolute bottom-2 left-2 px-2 py-0.5 text-[10px] lg:px-2.25 lg:py-0.75 lg:text-xs",
                    )}
                  >
                    {photo.tag}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
