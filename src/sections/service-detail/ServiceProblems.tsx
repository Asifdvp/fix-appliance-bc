import { BOOK_HREF } from "@/constants";
import { CheckIcon } from "@/shared/icons";
import { Eyebrow } from "@/shared/ui";
import type { Service, ServiceDetail } from "@/types";

type ServiceProblemsProps = { service: Service; detail: ServiceDetail };

/** Six common problems: a checked list card on phones, a two-column paragraph grid on desktop. */
export default function ServiceProblems({ service, detail }: ServiceProblemsProps) {
  return (
    <section aria-labelledby="problems-title" className="px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-0 lg:pb-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-2 lg:gap-1">
          <Eyebrow>What we fix</Eyebrow>
          <h2
            id="problems-title"
            className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-pretty text-ink lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
          >
            Common {detail.name} Problems
          </h2>
        </div>
        <ul className="overflow-hidden rounded-mobile-card bg-surface shadow-card sm:grid sm:grid-cols-2 lg:max-w-240 lg:gap-x-12 lg:gap-y-3.5 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:shadow-none">
          {detail.problems.map(({ title, description }) => (
            <li
              key={title}
              className="flex items-start gap-3 border-t border-surface-muted px-4.5 py-4 first:border-t-0 sm:nth-2:border-t-0 lg:border-t-0 lg:p-0"
            >
              <span
                aria-hidden="true"
                className="mt-px flex size-5.5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand lg:hidden"
              >
                <CheckIcon className="size-3.25" />
              </span>
              <p className="text-sm leading-5.25 text-pretty text-ink-600 lg:text-[15px] lg:leading-6">
                <strong className="font-bold text-ink">{title}.</strong> {description}
              </p>
            </li>
          ))}
        </ul>
        <a
          href={BOOK_HREF}
          data-book={service.bookingLabel}
          className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-6 text-[15px] font-bold text-white shadow-cta hover:bg-brand-hover hover:text-white sm:self-start lg:hidden"
        >
          {service.cta}
        </a>
      </div>
    </section>
  );
}
