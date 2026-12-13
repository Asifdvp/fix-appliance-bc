import Image from "next/image";
import Link from "next/link";
import { BOOK_HREF, CONTACT, ROUTES } from "@/constants";
import { brandLabel, getBrand } from "@/content/brands";
import { SERVICE_TOWNS, townAnchor } from "@/content/service-area";
import { townPageFor } from "@/content/town-pages";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon, CheckIcon, PhoneIcon } from "@/shared/icons";
import { initials } from "@/shared/lib/utils";
import { Eyebrow } from "@/shared/ui";
import type { JobLogEntry } from "@/types";
import JobBackground from "./JobBackground";
import { JobGallery } from "./JobGallery";

const H2 =
  "text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-ink lg:text-[30px] lg:leading-9 lg:tracking-[-0.8px]";
const SOFT_CARD = "rounded-callout bg-surface-subtle shadow-ring lg:rounded-panel";

type JobWorkProps = { job: JobLogEntry; bookingLabel?: string };

/**
 * Photos, our three-step notes, an optional homeowner tip, parts and the "Repaired by" card; the job summary + brand
 * card sit in a side column on desktop and follow the notes on phones.
 */
export default function JobWork({ job, bookingLabel }: JobWorkProps) {
  const brand = getBrand(job.brand);
  const applianceImage = SERVICES.find((s) => s.slug === job.appliance)?.image;
  const count = job.photos.length;
  const steps = [
    { title: "Reported problem", text: job.problem },
    { title: "Diagnosis", text: job.diagnosis },
    { title: "Repair", text: job.repair },
  ];
  // Only the facts the client supplied; the rest of the rows are left out.
  const rows: [term: string, value: string | undefined][] = [
    ["Appliance", job.model],
    ["Brand", brand && brandLabel(brand, job.appliance)],
    ["Location", job.town],
    ["Completed", job.date],
    ["Time on site", job.timeOnSite],
    ["Visit", job.visit],
    ["Warranty", job.warranty ? `${job.warranty} warranty` : "See your invoice"],
  ];
  const facts = rows.filter((row): row is [string, string] => !!row[1]);
  const townName = job.town.replace(", MD", "");
  const townPage = townPageFor(townName);
  const townHref = townPage
    ? ROUTES.town(townPage.slug)
    : SERVICE_TOWNS.some((t) => t.name === townName)
      ? `${ROUTES.area}#${townAnchor(townName)}`
      : undefined;

  return (
    <section aria-label="Job details" className="bg-surface px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-4 lg:pb-14">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-x-12 lg:gap-y-10">
        <div className="flex min-w-0 flex-col gap-10 lg:gap-12">
          {/* Photos */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-x-6 sm:gap-y-2">
              <div className="flex flex-col gap-2 lg:gap-1">
                <Eyebrow>Job photos</Eyebrow>
                <h2 id="photos-title" className={H2}>
                  Photos From This Job
                </h2>
              </div>
              <p className="text-[13px] text-ink-500 sm:font-semibold">
                {count === 0 ? "No photos yet" : count === 1 ? "1 photo" : `${count} photos`}
              </p>
            </div>
            {count ? (
              <JobGallery title={job.title} photos={job.photos} />
            ) : (
              <div
                className={`${SOFT_CARD} flex flex-col items-center gap-5 px-5 py-6 text-center sm:flex-row sm:gap-8 sm:px-8 sm:py-7 sm:text-left`}
              >
                {applianceImage && (
                  <Image
                    src={applianceImage}
                    alt=""
                    width={320}
                    height={320}
                    className="h-32 w-auto object-contain lg:h-37.5"
                  />
                )}
                <p className="flex flex-col gap-1.5">
                  <span className="text-lg font-extrabold text-ink">Photos from this job are on the way</span>
                  <span className="text-sm leading-5.25 text-ink-600">
                    Our notes below describe exactly what we found and fixed.
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* What we did */}
          <div className="flex flex-col gap-4 lg:gap-5">
            <div className="flex flex-col gap-2 lg:gap-1">
              <Eyebrow>What we did</Eyebrow>
              <h2 className={H2}>From Diagnosis to Fixed</h2>
            </div>
            <ol className="flex flex-col pl-1 lg:gap-3 lg:pl-0">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-3.5 lg:gap-4.5 lg:rounded-panel lg:bg-surface lg:px-6 lg:py-5.5 lg:shadow-card"
                >
                  <span className="flex flex-col items-center">
                    <span className="flex size-8.5 items-center justify-center rounded-icon bg-brand-50 text-[13px] font-extrabold text-brand-ink lg:size-11 lg:rounded-item lg:bg-brand-100 lg:text-[15px] lg:text-brand-hover">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < steps.length - 1 && (
                      <span aria-hidden="true" className="my-1 w-0.5 flex-1 bg-brand-100 lg:hidden" />
                    )}
                  </span>
                  <div className="flex min-w-0 flex-col gap-1 pt-1.5 pb-5.5 lg:gap-1.5 lg:p-0">
                    <h3 className="text-[17px] font-extrabold text-ink lg:leading-6">{step.title}</h3>
                    <p className="text-sm leading-5.25 text-ink-600 lg:text-[15px] lg:leading-6 lg:text-ink-700">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {job.tip && (
              <div
                role="note"
                aria-label="Homeowner tip"
                className="flex flex-col gap-1.5 rounded-callout bg-brand-50 px-5 py-4.5 lg:rounded-panel lg:px-6 lg:py-5"
              >
                <p className="text-[13px] font-bold tracking-[0.6px] text-brand-ink uppercase">Homeowner tip</p>
                <p className="text-[15px] leading-6 text-pretty text-ink-800 lg:text-base lg:leading-6.5 lg:text-ink">
                  {job.tip}
                </p>
              </div>
            )}

            <JobBackground job={job} />

            <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
              <div className={`${SOFT_CARD} flex flex-col gap-2.5 px-5 py-4.5 lg:gap-3 lg:px-6 lg:py-5.5`}>
                <h3 className="text-xs font-extrabold tracking-[0.8px] text-ink-500 uppercase lg:text-ink-600">
                  Parts replaced
                </h3>
                {job.parts.length ? (
                  <ul className="flex flex-wrap gap-2">
                    {job.parts.map((part) => (
                      <li
                        key={part}
                        className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[13px] font-bold text-ink-800 shadow-ring lg:gap-1.5"
                      >
                        <CheckIcon className="size-3.5 text-brand" />
                        {part}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-5.25 text-ink-700">No parts were needed for this repair.</p>
                )}
              </div>
              <div className={`${SOFT_CARD} flex items-center gap-3.5 px-4.5 py-4 lg:px-6 lg:py-5.5`}>
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[15px] font-extrabold text-brand-hover"
                >
                  {initials(job.technician.name)}
                </span>
                <p className="flex flex-col gap-px lg:gap-0.5">
                  <span className="text-[11px] font-extrabold tracking-[0.8px] text-ink-500 uppercase lg:text-xs lg:text-ink-600">
                    Repaired by
                  </span>
                  <span className="text-base font-extrabold text-ink">{job.technician.name}</span>
                  <span className="text-xs text-ink-500 lg:text-[13px]">{job.technician.role} · EPA 608 certified</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* A div, not <aside>: a complementary landmark must not sit inside the section. */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-42.5">
          <div className="flex flex-col gap-4.5 rounded-mobile-card bg-surface p-5 shadow-card lg:rounded-card lg:p-6.5">
            <h2 className="text-xl leading-6.5 font-extrabold tracking-[-0.4px] text-ink">Job Summary</h2>
            <dl className="-mt-2">
              {facts.map(([term, value]) => (
                <div
                  key={term}
                  className="flex justify-between gap-3 border-t border-surface-muted py-2.75 text-sm leading-5 lg:gap-4"
                >
                  <dt className="font-medium text-ink-500">{term}</dt>
                  <dd className="text-right font-bold text-ink">
                    {term === "Location" && townHref ? (
                      <Link
                        href={townHref}
                        className="underline decoration-1 underline-offset-2 hover:text-brand-hover"
                      >
                        {value}
                      </Link>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={BOOK_HREF}
              data-book={bookingLabel}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[15px] font-bold text-white shadow-cta hover:bg-brand-hover hover:text-white"
            >
              Book a Similar Repair
              <ArrowRightIcon className="size-3.75" />
            </a>
            <a
              href={CONTACT.phoneHref}
              className="-mt-1.5 flex h-12 items-center justify-center gap-2 rounded-full bg-surface-muted px-5 text-[15px] font-bold text-ink-800 hover:bg-line hover:text-ink"
            >
              <PhoneIcon className="size-4" />
              Call {CONTACT.phone}
            </a>
          </div>

          {brand && (
            <Link
              href={ROUTES.brand(brand.slug)}
              className="group flex items-center gap-3.5 rounded-callout bg-brand-50 px-4 py-3.5 text-ink hover:text-ink lg:rounded-panel lg:px-5 lg:py-4.5 lg:shadow-[inset_0_0_0_1px_var(--color-brand-100)]"
            >
              <span className="flex h-11 w-18 shrink-0 items-center justify-center rounded-item bg-white px-1.5">
                {brand.logo ? (
                  <Image
                    src={brand.logo.logo}
                    alt=""
                    width={brand.logo.width}
                    height={brand.logo.height}
                    className="h-auto max-h-6.5 w-auto max-w-15 object-contain"
                  />
                ) : (
                  <span className="text-xs font-extrabold text-ink-800">{brand.name}</span>
                )}
              </span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-extrabold">More {brand.name} Repairs</span>
                <span className="text-[13px] text-ink-600">Common problems and more jobs</span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-brand-hover transition-transform duration-180 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
