# Implementation Plan: Home Service Area with Google Map

**Spec**: [spec.md](./spec.md) | **Date**: 2026-11-30

| Area | File(s) | Change |
| --- | --- | --- |
| Section | `src/sections/shared/ServiceArea.tsx` | One card: copy, towns, Book + Call row, map panel with chip; `id="book"` moves here |
| Map | `src/sections/shared/ServiceAreaMap.tsx`, `GoogleAreaMap.tsx` (client), `ServiceAreaMapParts.tsx` | Lazy `APIProvider` + `Map` + `AdvancedMarker` per town; embed + chip shared |
| Booking | `src/shared/components/booking/BookingProvider.tsx`, `BookingDialog.tsx` | Unused `useBooking` context and ZIP prefill removed |
| Removed | `src/sections/shared/ZipCheck.tsx`, `MapPin` type | ZIP card is gone from the design |
| Data | `src/content/service-area.ts`, `src/types/index.ts` | `SERVICE_TOWNS` with coordinates, `HOME_BASE`, `AREA_INTRO`, `AREA_EMBED_SRC`; `LatLng`, `ServiceTown` |
| Links | `src/constants/index.ts`, `SiteFooter.tsx` | `ROUTES.area`, nav item, `GOOGLE_PROFILE_HREF`, `MAPS_HREF` |
| Header | `src/shared/components/SiteHeader.tsx` | Phone pill hidden `lg`–`xl` so seven links fit |
| Links | `src/shared/ui/SmartLink.tsx`, `NavLinks.tsx`, `SiteFooter.tsx` | "/page#section" renders a plain anchor so focus moves to the section (WCAG 2.4.3) |
| Token | `globals.css`, `docs/design-system/tokens.json` | `shadow-chip` |
| Config | `.env.example`, `.gitignore`, `.github/workflows/deploy.yml` | Maps key and Map ID documented; passed to the CI build from secrets |
| Docs | `docs/design-system/components/{ServiceArea,SiteHeader}/README.md`, `BACKLOG.md` | New layout, open items |

## Dependency justification: `@vis.gl/react-google-maps` 1.10.2
- Maintained by the vis.gl team with Google; the React wrapper Google's Maps docs point to. Declarative markers, React 19
  support, loads the official Maps JavaScript API itself (no second loader package).
- Small client island (only rendered when a key is set; the Maps script is requested near the viewport).
- Alternatives: a plain embed iframe cannot place a marker per town; Leaflet/MapLibre would not be a Google map, which
  the client requires.

## Map behaviour
- Bounds frame all towns (extra top padding for the chip). `gestureHandling="cooperative"` so one-finger page scroll is
  never captured on phones; zoom + fullscreen only; POIs not clickable.
- Markers are town centres from OpenStreetMap, never an address. Reisterstown (home base) gets the larger pin.
- The interactive map needs the key **and** a Map ID; otherwise, and if Google rejects the key at runtime
  (`gm_authFailure`, script error), the keyless embed is shown.
- Embed: centred between the towns (a place query would add a large card). Its own "Open in Maps" button sits
  top-left, so the chip moves top-right from `sm` and under the map on phones (too narrow for both); covering
  Google's button would hide its keyboard focus (WCAG 2.4.11). The chip precedes the map in the DOM (tab order).
- Split for loading: `ServiceAreaMap` (observer, tiny) dynamically imports `GoogleAreaMap` (the library) when near.

## Change 2026-12-24: Leaflet + OpenStreetMap
| Area | File(s) | Change |
| --- | --- | --- |
| State | `src/sections/shared/AreaMapContext.tsx` (client) | Selected town shared by list and map; scrolls the map into view on phones |
| List | `src/sections/shared/TownList.tsx` (client) | Town links (with a page) and toggle buttons; plain click selects |
| Map | `ServiceAreaMap.tsx` (observer, chip, live region), `LeafletAreaMap.tsx` (library, lazy) | Markers, cards, fly-to, "Show all towns" |
| Data | `src/content/town-pages.ts`, `src/types/index.ts` | `MAP_TOWNS` built on the server (`MapTown`), so the client gets no job log |
| Removed | `GoogleAreaMap.tsx`, `ServiceAreaMapParts.tsx`, `AREA_EMBED_SRC`, `NEXT_PUBLIC_GOOGLE_MAPS_*` | Google map, embed and keys |

### Dependency justification: `leaflet` 1.9.4 + `react-leaflet` 5.0.0
- Free and keyless with OpenStreetMap tiles; no billing account. The most used open map library, stable for years;
  react-leaflet 5 supports React 19. Same versions as the Margus site, where they run in production.
- Loaded only near the viewport (dynamic import, `ssr: false`), as the Google map was.
- Alternatives: the keyless Google embed cannot mark towns or zoom to one; the Maps JavaScript API needs a key, a Map ID
  and a card; MapLibre needs a vector tile provider (another key) for little gain here.

### Map behaviour
- `leaflet.css` is not in Tailwind's cascade layers, so it wins over utilities: card links use `!` colours, and the
  map box is `isolate` so Leaflet's z-indexes (up to 1000) stay under the chip and the header.
- Zoom 8–15 (no street level), wheel zoom off; on coarse pointers one-finger drag is off and the zoom buttons are
  hidden (pinch), which leaves a 240px phone map room for a town card under the chip; `flyTo` only without reduced
  motion. Markers are not tab stops: the list offers every town to keyboards.

**Verification**: `npx tsc --noEmit`, `npm run lint`, `npm run build`, Prettier; screenshots at 390 / 768 / 1024 / 1280 /
1440; header fit at 1024; keyed path checked with a dummy key (script deferred, no errors from our code);
code-review and accessibility agents.
