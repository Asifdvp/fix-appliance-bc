import { MAPS_HREF } from "@/constants";
import { AREA_COPY, AREA_EMBED_SRC } from "@/content/service-area";
import { MapPinIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";

/** Keyless Google embed of the area (no API key needed). */
export function AreaEmbed() {
  return (
    <iframe
      title={AREA_COPY.mapTitle}
      src={AREA_EMBED_SRC}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="absolute inset-0 size-full border-0"
    />
  );
}

const PLACEMENT = {
  /** Over the interactive map, as designed. */
  design: "absolute top-3 left-3 lg:top-5 lg:left-5",
  /** Over the embed, clear of its own "Open in Maps" button (top-left); too narrow for both below `sm`. */
  embed: "absolute top-3 right-3 max-sm:hidden lg:top-5 lg:right-5",
  /** Phones with the embed: under the map instead of on it. */
  below: "relative self-start",
};

/**
 * "Based in Reisterstown, MD" chip; opens the business in Google Maps. Render it before the map so it comes first in
 * the tab order, as it does on screen. Its hit area is enlarged to 44px.
 */
export function MapChip({ placement }: { placement: keyof typeof PLACEMENT }) {
  return (
    <a
      href={MAPS_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "z-1 flex min-h-8 items-center gap-1.5 rounded-full bg-surface px-3 text-xs font-bold text-ink shadow-chip before:absolute before:-inset-1.5 before:content-[''] hover:text-brand-hover lg:min-h-9 lg:px-3.5 lg:text-[13px]",
        PLACEMENT[placement],
      )}
    >
      <MapPinIcon className="size-3.5 text-brand" />
      {AREA_COPY.base}
      <span className="sr-only"> — {AREA_COPY.baseLinkHint}</span>
    </a>
  );
}
