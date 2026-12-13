import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { brandLabel, getBrand } from "@/content/brands";
import { CalendarIcon, ChevronRightIcon, ClockIcon, MapPinIcon, ShieldCheckIcon } from "@/shared/icons";
import { Badge } from "@/shared/ui";
import type { JobLogEntry } from "@/types";
import { JsonLd } from "@/shared/components/JsonLd";
import { breadcrumbJsonLd } from "@/shared/lib/seo";

type JobHeroProps = { job: JobLogEntry; heading: string; appliance: string };

/** Job opener: cover photo behind breadcrumb, status badges, the `h1`, summary and a row of the known facts. */
export default function JobHero({ job, heading, appliance }: JobHeroProps) {
  const brand = getBrand(job.brand);
  const meta = [
    { icon: MapPinIcon, text: job.town },
    job.date && { icon: CalendarIcon, text: job.date },
    job.timeOnSite && { icon: ClockIcon, text: `${job.timeOnSite} on site` },
    job.warranty && { icon: ShieldCheckIcon, text: `${job.warranty} warranty` },
  ].filter((item) => !!item);
  return (
    <section
      aria-labelledby="page-title"
      className="bg-surface px-4 pt-4 pb-2 sm:px-6 sm:pt-6 sm:pb-8 lg:px-8 lg:pb-10"
    >
      <div className="relative mx-auto flex max-w-7xl overflow-hidden rounded-card bg-ink sm:min-h-95 lg:rounded-hero">
        <Image
          src={job.cover}
          alt=""
          fill
          priority
          quality={50}
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover object-[center_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-night/78 to-night/92 sm:bg-linear-to-r sm:from-night/94 sm:via-night/82 sm:via-45% sm:to-night/30"
        />
        <div className="relative flex flex-1 flex-col gap-4 px-5 py-6 sm:justify-between sm:gap-9 sm:px-8 sm:py-7 lg:px-12 lg:pt-9 lg:pb-8">
          <JsonLd
            data={breadcrumbJsonLd([
              { label: "Home", href: ROUTES.home },
              { label: "Recent Jobs", href: ROUTES.jobs },
              { label: job.title },
            ])}
          />
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-ink-300 sm:text-sm sm:font-semibold sm:text-white/75">
              <li>
                <Link href={ROUTES.home} className="text-ink-300 hover:text-white sm:text-white/75">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRightIcon className="size-3 text-white/60" />
                <Link href={ROUTES.jobs} className="text-ink-300 hover:text-white sm:text-white/75">
                  Recent Jobs
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRightIcon className="size-3 text-white/60" />
                <span aria-current="page" className="font-semibold text-white">
                  {job.title}
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex max-w-175 flex-col gap-4 sm:gap-4.5">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <Badge tone="green" className="bg-success-ink px-2.5 py-1 lg:tracking-[0.4px]">
                Completed
              </Badge>
              <Badge
                tone="ink"
                className="bg-white/16 px-2.5 py-1 sm:bg-ink sm:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)] lg:tracking-[0.4px]"
              >
                {appliance}
              </Badge>
            </div>
            <h1
              id="page-title"
              className="text-[30px] leading-8.75 font-extrabold tracking-[-0.9px] text-pretty text-white sm:text-[40px] sm:leading-11.5 lg:text-[46px] lg:leading-13.5 lg:tracking-[-1.2px]"
            >
              {heading}
            </h1>
            <p className="text-[15px] leading-5.75 text-pretty text-line sm:text-[17px] sm:leading-6.75 sm:text-white/85">
              {job.summary}
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-3 border-t border-white/18 pt-4 text-sm font-semibold text-white sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3.5 sm:pt-5.5">
            {meta.map(({ icon: Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-2">
                <Icon className="size-4 shrink-0" />
                {text}
              </li>
            ))}
            {brand && (
              <li>
                <Link
                  href={ROUTES.brand(brand.slug)}
                  className="text-white underline underline-offset-3 hover:text-brand-200"
                >
                  {brandLabel(brand, job.appliance)} repair
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
