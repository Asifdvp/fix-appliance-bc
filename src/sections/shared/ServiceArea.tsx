import { AREA_LINE, ROUTES } from "@/constants";
import { MAP_HUB, MAP_PINS, SERVICE_TOWNS } from "@/content/service-area";
import { CheckIcon, MapPinIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { Eyebrow, Section, TextLink } from "@/shared/ui";
import { ZipCheck } from "./ZipCheck";

const CARD = "rounded-mobile-card bg-surface px-5 py-6 shadow-ring lg:rounded-card lg:p-8 lg:shadow-card";

export default function ServiceArea() {
  return (
    <Section
      id="area"
      tone="subtle"
      aria-labelledby="area-title"
      containerClassName="grid gap-5 lg:grid-cols-[2fr_1fr] lg:gap-6"
      data-reveal
    >
      <div className={cn(CARD, "flex flex-col gap-4.5 lg:gap-5")}>
        <Eyebrow>Our service area</Eyebrow>
        <h2
          id="area-title"
          className="text-2xl leading-7.5 font-extrabold tracking-[-0.6px] text-ink lg:text-[30px] lg:leading-9 lg:tracking-[-0.8px]"
        >
          {AREA_LINE}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <ul className="grid grid-cols-2 content-start gap-x-2.5 gap-y-3 lg:gap-x-5 lg:gap-y-2">
            {SERVICE_TOWNS.map((town) => (
              <li
                key={town}
                className="flex items-center gap-2 text-sm leading-5 font-medium text-ink-800 lg:min-h-8 lg:font-semibold"
              >
                <CheckIcon className="size-3.5 shrink-0 text-success" strokeWidth={2.4} />
                {town}
              </li>
            ))}
          </ul>
          <div
            className="relative hidden min-h-57.5 rounded-tile bg-brand-50 shadow-[inset_0_0_0_1px_var(--color-brand-100)] md:block"
            aria-hidden="true"
          >
            {MAP_PINS.map(({ town, position }) => (
              <span
                key={town}
                className={cn(
                  "absolute rounded-full bg-surface px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-ink-700 shadow-pin",
                  position,
                )}
              >
                {town}
              </span>
            ))}
            <span className="absolute top-1/2 left-1/2 flex -translate-1/2 items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-[13px] font-bold whitespace-nowrap text-white shadow-cta">
              <MapPinIcon className="size-3.25" strokeWidth={2.2} />
              {MAP_HUB}
            </span>
          </div>
        </div>
        <TextLink href={ROUTES.contact} className="self-start">
          View Full Service Area
        </TextLink>
      </div>

      <div id="book" className={cn(CARD, "flex scroll-mt-28 flex-col gap-3.5 lg:justify-between lg:gap-4")}>
        <div className="flex flex-col gap-3.5 lg:gap-4">
          <span className="flex size-11 items-center justify-center rounded-item bg-brand-50 text-brand lg:text-brand-hover">
            <MapPinIcon className="size-5" />
          </span>
          <h3 className="text-xl leading-6.5 font-extrabold tracking-[-0.4px] text-ink">
            Not sure if we service your area?
          </h3>
          <p className="text-sm leading-4.75 text-ink-500 lg:text-[13px] lg:leading-4.5">
            Enter your Maryland 5-digit ZIP code and we will confirm whether we serve your area.
          </p>
        </div>
        <ZipCheck />
      </div>
    </Section>
  );
}
