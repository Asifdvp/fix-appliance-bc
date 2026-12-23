# Plan: Service Area Coverage

- Types: `ServiceRegion` (`County | "Baltimore City"`), `CoverageRegion` (`region`, `places`).
- Data: `src/content/service-area.ts` → `SERVICE_TOWNS` (20, ZIPs from USPS, centres from OpenStreetMap place
  nodes), `SERVICE_COVERAGE` (61), `isMainTown()`, `SERVICE_AREA_PAGE.coverage` copy.
- Section: `src/sections/service-area/CoverageList.tsx` (server component, CSS columns 1 / 2 / 3, h3 per region,
  `townPageFor()` for links), placed after `TownGrid`.
- One source for town lists: `AREA_ANSWER` in `faq.ts` joins `SERVICE_TOWNS` with `joinList()` (new in
  `shared/lib/utils.ts`); `about.ts` reuses it.
- SEO: `REGIONS_SERVED` in `seo.ts` (5 counties + Baltimore City) shared by `businessJsonLd` and `serviceJsonLd`.
- Map embed zoom 10 → 9 so Aberdeen and Annapolis stay in view.
- No new dependencies.
