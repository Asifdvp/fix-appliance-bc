import { AREA_LINE, CONTACT, ROUTES } from "@/constants";
import { AREA_COPY } from "@/content/service-area";
import { MAP_TOWNS } from "@/content/town-pages";
import { Button, Eyebrow, Section } from "@/shared/ui";
import { AreaMapProvider } from "./AreaMapContext";
import { ServiceAreaMap } from "./ServiceAreaMap";
import { TownList } from "./TownList";

/**
 * Coverage card (design: Home, 2026-11-30): copy and town list beside a map of the main towns; the map sits on top on
 * phones. Picking a town in the list flies the map there (spec 016, Leaflet since 2026-12-24).
 * `id="book"` keeps the no-JS fallback of every "Book a Repair" link pointing at a way to reach us.
 */
export default function ServiceArea() {
  return (
    <Section id="area" tone="subtle" aria-labelledby="area-title" data-reveal>
      <AreaMapProvider>
        <div
          id="book"
          className="grid scroll-mt-28 overflow-hidden rounded-mobile-card bg-surface shadow-ring lg:grid-cols-[5fr_7fr] lg:rounded-card lg:shadow-card"
        >
          <div className="flex flex-col gap-4.5 px-5 py-6 sm:px-8 sm:py-8 lg:gap-5 lg:p-10">
            <Eyebrow>Our service area</Eyebrow>
            <h2
              id="area-title"
              className="text-2xl leading-7.5 font-extrabold tracking-[-0.6px] text-ink lg:text-[30px] lg:leading-9 lg:tracking-[-0.8px]"
            >
              {AREA_LINE}
            </h2>
            <p className="text-sm leading-5.25 text-ink-500">{AREA_COPY.intro}</p>
            <TownList towns={MAP_TOWNS} />
            <div className="mt-1.5 flex flex-col items-stretch gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 lg:mt-auto lg:border-t lg:border-surface-muted lg:pt-5">
              <Button href={ROUTES.area} className="min-h-12 text-[15px] lg:min-h-11 lg:px-5.5 lg:text-sm">
                View Full Service Area
              </Button>
              <a
                href={CONTACT.phoneHref}
                className="flex min-h-11 items-center justify-center text-[15px] font-bold lg:text-sm"
              >
                Call {CONTACT.phone}
              </a>
            </div>
          </div>

          <div className="relative h-60 bg-brand-50 max-lg:order-first sm:h-80 lg:h-auto lg:min-h-115">
            <ServiceAreaMap towns={MAP_TOWNS} />
          </div>
        </div>
      </AreaMapProvider>
    </Section>
  );
}
