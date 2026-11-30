import Image from "next/image";
import { ROUTES } from "@/constants";
import { MapPinIcon } from "@/shared/icons";
import { Badge, Section, SectionHeader, TextLink } from "@/shared/ui";
import type { ServiceDetail } from "@/types";

const PHOTO_SIZES = "(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw";

export default function ServiceJobs({ detail }: { detail: ServiceDetail }) {
  return (
    <Section
      id="jobs"
      tone="subtle"
      aria-labelledby="jobs-title"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="jobs-title"
        eyebrow="Real repairs in your community"
        title={`Recent ${detail.name} Repair Jobs`}
        description="Real jobs. Real results. Real customers."
        action={<TextLink href={ROUTES.jobs}>View More Projects</TextLink>}
        className="[&_h2]:text-pretty"
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {detail.jobs.map((job) => (
          <li key={job.title}>
            <article className="flex h-full flex-col overflow-hidden rounded-mobile-card bg-surface shadow-[0px_10px_30px_-5px_rgba(15,23,42,0.08)] transition-all duration-180 lg:rounded-card lg:shadow-card lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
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
                    className="absolute bottom-2.5 left-2.5 px-2.25 py-0.75 lg:bottom-3 lg:left-3 lg:px-2.5"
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
                  <Badge className="absolute right-2.5 bottom-2.5 px-2.25 py-0.75 lg:right-3 lg:bottom-3 lg:px-2.5">
                    After
                  </Badge>
                </div>
              </div>
              <div className="flex flex-col gap-2 px-5 pt-4.5 pb-5 lg:gap-2.5 lg:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 lg:font-semibold">
                    <MapPinIcon className="size-3.75" />
                    {job.town}
                  </p>
                  <span className="rounded-full bg-surface-muted px-2.5 py-0.75 text-[13px] font-bold text-ink-700">
                    {job.brand}
                  </span>
                </div>
                <h3 className="text-[17px] font-extrabold text-ink lg:text-base lg:leading-5.25 lg:tracking-[-0.2px]">
                  {job.title}
                </h3>
                <p className="text-[13px] leading-4.75 text-ink-600 lg:text-sm">{job.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
