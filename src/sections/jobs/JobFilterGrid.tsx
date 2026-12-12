"use client";

import { useState } from "react";
import { JobPhotoCard } from "@/sections/shared/JobPhotoCard";
import { cn } from "@/shared/lib/utils";
import type { JobPhoto } from "@/types";

export type JobCardData = {
  slug: string;
  title: string;
  town: string;
  symptom: string;
  photos: JobPhoto[];
  /** `JobFilter.id` the job belongs to */
  group: string;
};

type JobFilterGridProps = {
  filters: { id: string; label: string; count: number }[];
  jobs: JobCardData[];
};

/** Appliance chips over the job grid. Every card is in the server HTML; a chip only narrows what is shown. */
export function JobFilterGrid({ filters, jobs }: JobFilterGridProps) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? jobs : jobs.filter((job) => job.group === filter);
  const chips = [{ id: "all", label: "All Jobs", count: jobs.length }, ...filters];
  const active = chips.find((chip) => chip.id === filter) ?? chips[0];

  return (
    <div className="flex flex-col gap-5 lg:gap-7">
      <div
        role="group"
        aria-label="Filter jobs by appliance"
        className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 py-1.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:p-0"
      >
        {chips.map(({ id, label, count }) => {
          const on = id === filter;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(id)}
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
      <p aria-live="polite" className="sr-only">
        {`Showing ${visible.length} ${visible.length === 1 ? "job" : "jobs"}${filter === "all" ? "" : `: ${active.label}`}`}
      </p>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {visible.map((job) => (
          <JobPhotoCard
            key={job.slug}
            slug={job.slug}
            title={job.title}
            town={job.town}
            symptom={job.symptom}
            photos={job.photos}
          />
        ))}
      </ul>
    </div>
  );
}
