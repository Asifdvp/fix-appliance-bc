"use client";

import { AdvancedMarker, AdvancedMarkerAnchorPoint, APIProvider, Map } from "@vis.gl/react-google-maps";
import { AREA_COPY, SERVICE_TOWNS } from "@/content/service-area";
import { MapPinIcon } from "@/shared/icons";

/** Frame every town, with room for the chip in the top-left corner. */
const BOUNDS = {
  north: Math.max(...SERVICE_TOWNS.map((t) => t.position.lat)),
  south: Math.min(...SERVICE_TOWNS.map((t) => t.position.lat)),
  east: Math.max(...SERVICE_TOWNS.map((t) => t.position.lng)),
  west: Math.min(...SERVICE_TOWNS.map((t) => t.position.lng)),
  padding: { top: 64, right: 32, bottom: 32, left: 32 },
};

type GoogleAreaMapProps = { apiKey: string; mapId: string; onError: () => void };

/** Maps JavaScript API map: a dot on every town we serve and a larger pin on the town we are based in. */
export function GoogleAreaMap({ apiKey, mapId, onError }: GoogleAreaMapProps) {
  return (
    <APIProvider apiKey={apiKey} language="en" region="US" onError={onError}>
      <Map
        mapId={mapId}
        defaultBounds={BOUNDS}
        gestureHandling="cooperative"
        disableDefaultUI
        zoomControl
        fullscreenControl
        clickableIcons={false}
        className="size-full"
      >
        {SERVICE_TOWNS.map(({ name, position, home }) => (
          <AdvancedMarker
            key={name}
            position={position}
            title={home ? AREA_COPY.base : name}
            anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
            zIndex={home ? 2 : 1}
          >
            {home ? (
              <span className="flex size-8 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-cta">
                <MapPinIcon className="size-4" strokeWidth={2.2} />
              </span>
            ) : (
              <span className="block size-3.5 rounded-full border-2 border-white bg-brand shadow-float" />
            )}
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}
