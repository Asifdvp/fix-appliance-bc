import Link from "next/link";
import { ROUTES } from "@/constants";
import { getBlogPost } from "@/content/blog";
import { brandLabel, getBrand } from "@/content/brands";
import { JOB_EXPLAINERS } from "@/content/job-explainers";
import { SERVICES } from "@/content/services";
import { townPageFor } from "@/content/town-pages";
import { ArrowRightIcon } from "@/shared/icons";
import { CheckDisc } from "@/shared/ui";
import type { JobLogEntry } from "@/types";

const H2 =
  "text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-ink lg:text-[30px] lg:leading-9 lg:tracking-[-0.8px]";
const LINK =
  "group flex min-h-11 items-center justify-between gap-3 rounded-callout bg-surface px-4 py-3 text-[15px] font-bold text-ink shadow-ring hover:text-ink lg:rounded-panel";

/** Why this kind of failure happens, signs to watch for, and links to the guide, service, brand and town pages. */
export default function JobBackground({ job }: { job: JobLogEntry }) {
  const info = JOB_EXPLAINERS[job.slug];
  if (!info) return null;
  const guide = getBlogPost(info.guide);
  const service = SERVICES.find((s) => s.slug === job.appliance);
  const brand = getBrand(job.brand);
  const town = townPageFor(job.town);
  const links = [
    guide && { href: ROUTES.post(guide.slug), label: `Guide: ${guide.title}` },
    service && { href: ROUTES.service(service.slug), label: service.repairLabel },
    brand && { href: ROUTES.brand(brand.slug), label: `${brandLabel(brand, job.appliance)} Repair` },
    town && { href: ROUTES.town(town.slug), label: `Appliance Repair in ${town.town}` },
  ].filter((l): l is { href: string; label: string } => !!l);

  return (
    <div className="flex flex-col gap-6 lg:gap-7">
      <section aria-labelledby="why-title" className="flex flex-col gap-3">
        <h2 id="why-title" className={H2}>
          Why This Happens
        </h2>
        <p className="text-base leading-6.75 text-pretty text-ink-700">{info.why}</p>
      </section>
      <section aria-labelledby="signs-title" className="flex flex-col gap-3">
        <h2 id="signs-title" className={H2}>
          Signs to Watch For
        </h2>
        <ul className="flex flex-col gap-2.5">
          {info.signs.map((sign) => (
            <li key={sign} className="flex items-start gap-2.5 text-[15px] leading-6 text-ink-700">
              <CheckDisc className="mt-0.5 shrink-0" />
              {sign}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="diy-title" className="flex flex-col gap-3">
        <h2 id="diy-title" className={H2}>
          Can You Fix It Yourself?
        </h2>
        <p className="text-base leading-6.75 text-pretty text-ink-700">{info.diy}</p>
      </section>
      {links.length > 0 && (
        <nav aria-label="Related pages" className="flex flex-col gap-3">
          <h2 className="text-xs font-extrabold tracking-[0.8px] text-ink-500 uppercase">Related</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={LINK}>
                  {label}
                  <ArrowRightIcon className="size-3.5 shrink-0 text-brand-hover transition-transform duration-180 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
