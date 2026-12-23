import Link from "next/link";
import { ROUTES } from "@/constants";
import { TOWN_PAGES } from "@/content/town-pages";
import { ArrowRightIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";

const CARD =
  "group flex min-h-13 items-center justify-between gap-3 rounded-callout bg-surface px-4.5 py-4 text-[15px] font-bold text-ink shadow-ring transition-all duration-180 hover:text-ink lg:rounded-panel lg:px-5.5 lg:py-4.5 lg:shadow-card lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover motion-reduce:lg:hover:translate-y-0";

/** The other town pages and the full Service Area list. */
export default function TownLinks({ current }: { current: string }) {
  const links = [
    ...TOWN_PAGES.filter((page) => page.slug !== current).map((page) => ({
      href: ROUTES.town(page.slug),
      label: `Appliance Repair in ${page.town}`,
    })),
    { href: ROUTES.area, label: "All Towns We Serve" },
  ];
  return (
    <Section
      tone="subtle"
      aria-labelledby="town-links-title"
      padding="py-12 lg:py-16"
      containerClassName="flex flex-col gap-5 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="town-links-title"
        eyebrow="Nearby"
        title="Other Towns We Serve"
        description="Based in Reisterstown, we work across Baltimore County, Baltimore City and nearby Carroll, Howard, Harford and Anne Arundel towns."
        className="lg:max-w-160"
      />
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={CARD}>
              {label}
              <ArrowRightIcon className="size-3.5 shrink-0 text-brand-hover transition-transform duration-180 group-hover:translate-x-0.5 lg:size-3.75" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
