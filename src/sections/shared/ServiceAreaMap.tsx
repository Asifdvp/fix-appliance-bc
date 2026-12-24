"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { MAPS_HREF } from "@/constants";
import { AREA_COPY } from "@/content/service-area";
import { MapPinIcon } from "@/shared/icons";
import type { MapTown } from "@/types";
import { useAreaMap } from "./AreaMapContext";

// Leaflet and the map tiles are only fetched once the section is about to scroll into view.
const LeafletAreaMap = dynamic(() => import("./LeafletAreaMap").then((m) => m.LeafletAreaMap), { ssr: false });

/**
 * Map island of the service area section: the "Based in" chip, the OpenStreetMap map of the main towns once the
 * section nears the viewport, and a spoken note of the town on show.
 */
export function ServiceAreaMap({ towns }: { towns: MapTown[] }) {
  const { selected, mapRef } = useAreaMap();
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mapRef]);

  const town = selected && towns.find((t) => t.name === selected.name);

  return (
    <div
      ref={mapRef}
      role="region"
      aria-label={AREA_COPY.map.label}
      className="absolute inset-0 scroll-mt-20 scroll-mb-24 lg:scroll-mb-0"
    >
      <MapChip />
      {near && <LeafletAreaMap towns={towns} />}
      <p aria-live="polite" className="sr-only">
        {town ? AREA_COPY.map.shown(town.name, town.county) : ""}
      </p>
    </div>
  );
}

/**
 * "Based in Reisterstown, MD" chip; opens the business in Google Maps. It comes before the map, so it is first in the
 * tab order, as on screen. Its hit area is enlarged to 44px.
 */
function MapChip() {
  return (
    <a
      href={MAPS_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute top-3 left-3 z-1 flex min-h-8 items-center gap-1.5 rounded-full bg-surface px-3 text-xs font-bold text-ink shadow-chip before:absolute before:-inset-1.5 before:content-[''] hover:text-brand-hover lg:top-5 lg:left-5 lg:min-h-9 lg:px-3.5 lg:text-[13px]"
    >
      <MapPinIcon className="size-3.5 text-brand" />
      {AREA_COPY.base}
      <span className="sr-only"> — {AREA_COPY.baseLinkHint}</span>
    </a>
  );
}
