"use client";

import "leaflet/dist/leaflet.css";
import {
  divIcon,
  latLngBounds,
  type FitBoundsOptions,
  type LatLngTuple,
  type Map as LeafletMap,
  type Marker as LeafletMarker,
  type PointTuple,
} from "leaflet";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AttributionControl, MapContainer, Marker, Popup, TileLayer, ZoomControl } from "react-leaflet";
import { BOOK_HREF } from "@/constants";
import { AREA_COPY } from "@/content/service-area";
import { ArrowRightIcon } from "@/shared/icons";
import type { MapTown } from "@/types";
import { prefersReducedMotion, useAreaMap } from "./AreaMapContext";

/** OpenStreetMap's standard tiles: free and keyless; the tile policy asks for the credit below to stay visible. */
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
/** One town fills the map at this zoom; street level is never needed, which also keeps tile use low. */
const TOWN_ZOOM = 12;
const MIN_ZOOM = 8;
const MAX_ZOOM = 15;
/**
 * Room kept free when framing the area and when a town card pans into view: the "Based in" chip along the top (with the
 * zoom buttons beside it, which touch screens do without: they pinch) and the credit line at the bottom. A phone map is
 * only 240px tall, so every pixel of it counts.
 */
const CLEAR = {
  touch: { topLeft: [16, 56], bottomRight: [16, 24] },
  pointer: { topLeft: [16, 80], bottomRight: [16, 24] },
} satisfies Record<string, { topLeft: PointTuple; bottomRight: PointTuple }>;
const FLY_SECONDS = 0.8;

/** Same drawing as `MapPinIcon`: Leaflet markers take an HTML string, not a React element. */
const PIN =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true"><path d="M20 10.5c0 6.2-8 11.5-8 11.5S4 16.7 4 10.5a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10.2" r="2.8"/></svg>';

/** A marker whose whole box is the click target; `className: ""` drops Leaflet's white `.leaflet-div-icon` square. */
const icon = (html: string, size: number) =>
  divIcon({
    className: "",
    html: `<span class="flex size-full items-center justify-center">${html}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });

const DOT = "block rounded-full border-2 border-white bg-brand shadow-float";
const BASE =
  "flex size-8 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-cta";
const ICONS = {
  town: icon(`<span class="${DOT} size-3.5"></span>`, 28),
  townActive: icon(`<span class="${DOT} size-5 ring-4 ring-brand/25"></span>`, 28),
  home: icon(`<span class="${BASE}">${PIN}</span>`, 36),
  homeActive: icon(`<span class="${BASE} ring-4 ring-brand/25">${PIN}</span>`, 36),
};

const markerIcon = (town: MapTown, active: boolean) =>
  town.home ? (active ? ICONS.homeActive : ICONS.home) : active ? ICONS.townActive : ICONS.town;

const toLatLng = ({ position }: MapTown): LatLngTuple => [position.lat, position.lng];

/**
 * OpenStreetMap map of the main towns (Leaflet). A town picked from the list is flown to and its card opened; a click
 * on a marker selects that town in the list. Loaded on the client only, from `ServiceAreaMap`.
 */
export function LeafletAreaMap({ towns }: { towns: MapTown[] }) {
  const { selected, select, clear } = useAreaMap();
  const [map, setMap] = useState<LeafletMap | null>(null);
  const markers = useRef(new Map<string, LeafletMarker>());
  const bounds = useMemo(() => latLngBounds(towns.map(toLatLng)), [towns]);
  // On touch screens one finger keeps scrolling the page and a pinch zooms the map (no zoom buttons there).
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const room = touch ? CLEAR.touch : CLEAR.pointer;
  const fit: FitBoundsOptions = { paddingTopLeft: room.topLeft, paddingBottomRight: room.bottomRight };

  useEffect(() => {
    if (!map || selected?.from !== "list") return;
    const town = towns.find((t) => t.name === selected.name);
    const marker = markers.current.get(selected.name);
    if (!town || !marker) return;

    const open = () => marker.openPopup();
    map.closePopup();
    if (prefersReducedMotion()) {
      map.setView(toLatLng(town), TOWN_ZOOM);
      open();
      return;
    }
    map.once("moveend", open);
    map.flyTo(toLatLng(town), TOWN_ZOOM, { duration: FLY_SECONDS });
    return () => {
      map.off("moveend", open);
    };
  }, [map, selected, towns]);

  const showAll = () => {
    if (!map) return;
    map.closePopup();
    clear();
    if (prefersReducedMotion()) map.fitBounds(bounds, fit);
    else map.flyToBounds(bounds, { ...fit, duration: FLY_SECONDS });
  };

  return (
    <>
      {/* Leaflet's panes and controls stack up to z-index 1000; `isolate` keeps them under the chip and the button. */}
      <div className="absolute inset-0 isolate">
        <MapContainer
          ref={setMap}
          bounds={bounds}
          boundsOptions={fit}
          minZoom={MIN_ZOOM}
          maxZoom={MAX_ZOOM}
          scrollWheelZoom={false}
          dragging={!touch}
          zoomControl={false}
          attributionControl={false}
          className="size-full bg-brand-50"
        >
          <TileLayer url={TILES} attribution={ATTRIBUTION} />
          {!touch && <ZoomControl position="topright" />}
          <AttributionControl position="bottomright" prefix={false} />
          {towns.map((town) => {
            const active = selected?.name === town.name;
            return (
              <Marker
                key={town.name}
                ref={(marker) => {
                  if (!marker) return;
                  markers.current.set(town.name, marker);
                  return () => {
                    markers.current.delete(town.name);
                  };
                }}
                position={toLatLng(town)}
                icon={markerIcon(town, active)}
                title={town.name}
                // The town list beside the map offers every marker to keyboards already.
                keyboard={false}
                zIndexOffset={active ? 2000 : town.home ? 1000 : 0}
                eventHandlers={{ click: () => select({ name: town.name, from: "map" }) }}
              >
                {/* 256px of text keeps the card inside a 343px phone map, clear of both edges. */}
                <Popup maxWidth={256} autoPanPaddingTopLeft={room.topLeft} autoPanPaddingBottomRight={room.bottomRight}>
                  <TownCard town={town} />
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
      {selected && (
        <button
          type="button"
          onClick={showAll}
          className="absolute bottom-3 left-3 z-1 flex min-h-8 items-center rounded-full bg-surface px-3 text-xs font-bold text-ink shadow-chip before:absolute before:-inset-1.5 before:content-[''] hover:text-brand-hover lg:bottom-5 lg:left-5 lg:min-h-9 lg:px-3.5 lg:text-[13px]"
        >
          {AREA_COPY.map.showAll}
        </button>
      )}
    </>
  );
}

// leaflet.css sits outside Tailwind's cascade layers, so its `.leaflet-container a` colour wins unless marked `!`.
const CARD_LINK =
  "mt-1.5 flex items-center gap-1 text-[13px] leading-5 font-bold text-brand! hover:text-brand-hover! hover:underline";

/** The card a marker opens: the same facts as the town's card on the Service Area page, and where to go next. */
function TownCard({ town }: { town: MapTown }) {
  return (
    <div className="flex flex-col font-sans text-ink">
      <span className="text-sm leading-5 font-bold">{town.name}</span>
      <span className="text-xs leading-4 text-ink-500">{town.county}</span>
      <span className="mt-1.5 text-[13px] leading-5">{town.note}</span>
      {town.jobs && <span className="text-[13px] leading-5">{town.jobs}</span>}
      {town.href ? (
        <Link href={town.href} className={CARD_LINK}>
          {AREA_COPY.map.townLink(town.name)}
          <ArrowRightIcon className="size-3.5" />
        </Link>
      ) : (
        <a href={BOOK_HREF} className={CARD_LINK}>
          {AREA_COPY.map.book}
          <ArrowRightIcon className="size-3.5" />
        </a>
      )}
    </div>
  );
}
