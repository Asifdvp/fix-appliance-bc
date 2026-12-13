import Link from "next/link";
import { ROUTES } from "@/constants";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";

type ServiceLinksProps = { id: string; eyebrow: string; title: string; description: string };

/** A link to each service page (Service Area, town pages). List on phones, 2 columns from `sm`, 3 from `lg`. */
export function ServiceLinks({ id, eyebrow, title, description }: ServiceLinksProps) {
  return (
    <Section
      aria-labelledby={id}
      padding="py-12 lg:py-16"
      containerClassName="flex flex-col gap-5 lg:gap-8"
      data-reveal
    >
      <SectionHeader id={id} eyebrow={eyebrow} title={title} description={description} className="lg:max-w-160" />
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {SERVICES.map(({ slug, repairLabel }) => (
          <li key={slug}>
            <Link
              href={ROUTES.service(slug)}
              className="group flex min-h-13 items-center justify-between gap-3 rounded-callout bg-surface px-4.5 py-4 text-[15px] font-bold text-ink shadow-ring transition-all duration-180 hover:text-ink lg:rounded-panel lg:px-5.5 lg:py-4.5 lg:shadow-card lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover motion-reduce:lg:hover:translate-y-0"
            >
              {repairLabel}
              <ArrowRightIcon className="size-3.5 shrink-0 text-brand-hover transition-transform duration-180 group-hover:translate-x-0.5 lg:size-3.75" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
