import { AREA_LINE, CONTACT, ROUTES } from "@/constants";
import { AREA_COPY, SERVICE_TOWNS } from "@/content/service-area";
import { CheckIcon } from "@/shared/icons";
import { Button, Eyebrow, Section } from "@/shared/ui";
import { ServiceAreaMap } from "./ServiceAreaMap";
import { AreaEmbed, MapChip } from "./ServiceAreaMapParts";

// TODO(BACKLOG): Maps JavaScript API key and Map ID (both needed for the markers). Until then: keyless Google embed.
const MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const MAPS_MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID;

const TOWN = "flex items-center gap-2 text-sm leading-5 font-medium text-ink-800 lg:font-semibold";

/**
 * Coverage card (design: Home, 2026-11-30): copy and town list beside a Google map; the map sits on top on phones.
 * `id="book"` keeps the no-JS fallback of every "Book a Repair" link pointing at a way to reach us.
 */
export default function ServiceArea() {
  return (
    <Section id="area" tone="subtle" aria-labelledby="area-title" data-reveal>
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
          <ul className="grid grid-cols-2 gap-x-2.5 gap-y-3 sm:grid-cols-3 lg:grid-cols-2 lg:gap-x-5">
            {[...SERVICE_TOWNS.map((t) => t.name), AREA_COPY.nearby].map((name) => (
              <li key={name} className={TOWN}>
                <CheckIcon className="size-3.5 shrink-0 text-success" strokeWidth={2.4} />
                {name}
              </li>
            ))}
          </ul>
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
          {MAPS_API_KEY && MAPS_MAP_ID ? (
            <ServiceAreaMap apiKey={MAPS_API_KEY} mapId={MAPS_MAP_ID} />
          ) : (
            // Keyless embed: the chip sits top-right from `sm`; on phones it moves under the map (block below).
            <>
              <MapChip placement="embed" />
              <AreaEmbed />
            </>
          )}
        </div>
        {!(MAPS_API_KEY && MAPS_MAP_ID) && (
          <div className="flex px-5 pt-5 max-lg:order-first sm:hidden">
            <MapChip placement="below" />
          </div>
        )}
      </div>
    </Section>
  );
}
