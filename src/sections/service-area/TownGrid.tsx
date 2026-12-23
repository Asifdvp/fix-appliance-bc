import { BOOK_HREF, ROUTES } from "@/constants";
import { SERVICE_AREA_PAGE, SERVICE_TOWNS, townAnchor } from "@/content/service-area";
import { townCardFacts, townPageFor } from "@/content/town-pages";
import { ArrowRightIcon, MapPinIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";

const COPY = SERVICE_AREA_PAGE.towns;

/**
 * "Communities we serve": one card per town. A town with its own page links there; the others open the booking dialog.
 * Phones: two compact columns (pin band, name, county, ZIP). From `md`: the desktop card with ZIP band, the town's
 * distance from our base and, where we have them, its repairs on the site.
 */
export default function TownGrid() {
  return (
    <Section
      aria-labelledby="towns-title"
      padding="py-8 lg:pt-4 lg:pb-16"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="towns-title"
        eyebrow={COPY.eyebrow}
        title={COPY.title}
        description={COPY.description}
        className="lg:max-w-160"
      />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] md:gap-6">
        {SERVICE_TOWNS.map((town) => {
          const zips = `ZIP ${town.zips.join(" · ")}`;
          const id = townAnchor(town.name);
          const page = townPageFor(town.name);
          const facts = townCardFacts(town);
          return (
            <li key={town.name} id={id} className="scroll-mt-24">
              <a
                href={page ? ROUTES.town(page.slug) : BOOK_HREF}
                aria-label={page ? `Appliance repair in ${town.name}` : `Book a repair in ${town.name}`}
                // The label replaces the card text, so county and ZIP are read as its description.
                aria-describedby={`${id}-county ${id}-zip`}
                className="group flex h-full flex-col overflow-hidden rounded-mobile-card bg-surface text-ink shadow-card transition-all duration-180 hover:text-ink md:rounded-card lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover motion-reduce:lg:hover:translate-y-0"
              >
                <div className="flex h-19 flex-col items-center justify-center gap-2.5 border-b border-surface-muted bg-surface-subtle md:h-30">
                  <span className="flex size-8.5 items-center justify-center rounded-full bg-brand text-white md:size-11 md:shadow-cta">
                    <MapPinIcon className="size-4 md:size-5" />
                  </span>
                  <span id={`${id}-zip`} className="hidden text-[13px] font-bold text-ink-600 md:block">
                    {zips}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 px-3.5 pt-3 pb-3.5 md:gap-2.5 md:px-5.5 md:pt-5 md:pb-5.5">
                  <div className="flex flex-col items-start gap-1.5 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-2">
                    <h3 className="text-[15px] leading-4.75 font-extrabold md:text-lg md:leading-6">{town.name}</h3>
                    <span
                      id={`${id}-county`}
                      className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-bold text-ink-600 md:px-2.5 md:py-0.75 md:text-xs"
                    >
                      {town.county}
                    </span>
                  </div>
                  <p className="hidden text-[13px] leading-4.75 text-ink-500 md:block">{facts.note}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-1 md:pt-2">
                    <span className="text-[11px] font-semibold text-ink-600 md:hidden">{zips}</span>
                    {facts.jobs && (
                      <span className="hidden text-[13px] font-semibold text-ink-600 md:block">{facts.jobs}</span>
                    )}
                    <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-bold text-brand-hover">
                      <span className="hidden md:inline">{page ? "View" : "Book"}</span>
                      <ArrowRightIcon className="size-3.5 transition-transform duration-180 group-hover:translate-x-0.5 md:size-3.75" />
                    </span>
                  </div>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
