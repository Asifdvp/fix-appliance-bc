# Implementation Plan: Service Area Page

**Spec**: [spec.md](./spec.md) | **Date**: 2026-11-30

| Area | File(s) | Change |
| --- | --- | --- |
| Route | `src/app/service-area/page.tsx` | Metadata, JSON-LD, `PageHero` → `TownGrid` → `AreaServices` → `CtaBanner` → `Faq` |
| Sections | `src/sections/service-area/TownGrid.tsx`, `AreaServices.tsx` | Town cards (phone + desktop layouts); service links |
| Data | `src/types/index.ts`, `src/content/service-area.ts` | `ServiceTown` gains `county` and `zips`; `SERVICE_AREA_PAGE` copy; `townNote()` |
| FAQ | `src/content/faq.ts` | `SERVICE_AREA_FAQS` (shared area, fee and same-day answers) |
| Links | `src/constants/index.ts`, `src/sections/shared/ServiceArea.tsx` | `ROUTES.area = "/service-area"`; Home/Contact section gets "View Full Service Area" back |
| Docs | `docs/design-system/components/TownCard/README.md`, `BACKLOG.md`, `specs/016/tasks.md` | New component, closed items |

## SEO
- Title and a 150–160 character description naming the main towns and counties; OpenGraph title/description.
- `HomeAndConstructionBusiness` JSON-LD: name, phone, hours, locality-only address, `areaServed` (nine `City` + five
  `AdministrativeArea`), `hasOfferCatalog` with the nine services. Serialized with `<` escaped.
- Heading outline h1 → h2 → h3 (town names); town names, counties and ZIP codes as text; descriptive internal links to
  every service page.
- Deferred until the domain is known: canonical, OG URL/image, `sitemap.ts`, `robots.ts`, BreadcrumbList and `url`/`@id`.

## Layout notes
- Town grid: 2 columns, 12px gap below `md`; from `md` `repeat(auto-fill, minmax(260px, 1fr))`, 24px gap.
- Desktop card hover: lift 3px + `shadow-card-hover`, like the other cards.
- Service links: list below `sm`, 2 columns from `sm`, 3 from `lg`.

**Verification**: `npx tsc --noEmit`, `npm run lint`, `npm run build`, Prettier; screenshots at 320 / 390 / 768 / 1024 /
1440 against the exports; JSON-LD parsed from the built HTML; accessibility and SEO review agents.
