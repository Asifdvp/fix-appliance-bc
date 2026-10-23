# Feature Specification: Service Detail Pages

**Feature Branch**: `004-service-detail`
**Created**: 2026-10-20
**Status**: Ready for planning
**Input**: "Build the Service Detail page from the design (desktop + mobile), professional quality."

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Learn about my appliance's repair and book (Priority: P1)

A homeowner arrives at `/services/<slug>` (from the Services grid, mega-menu, footer or search), recognises their
problem, sees proof (recent jobs) and books or calls.

**Independent Test**: All nine pages (`refrigerator`, `washer`, `dryer`, `oven`, `dishwasher`, `microwave`,
`disposal`, `cooktop`, `icemaker`) render statically at 375 / 768 / 1280px with that service's content.

**Acceptance Scenarios**:

1. **Given** `/services/refrigerator`, **Then** sections render: Page hero (breadcrumb Home › Services › Refrigerator Repair, rating row, h1 "Refrigerator Repair in Baltimore County", trust row), Overview (about copy, types we service, product panel with three facts, Call + All Services actions), Common problems (six), Recent jobs (three, with brand), Care & repair guides (three), FAQ (four, service specific).
2. **Given** a phone, **Then** the problems render as a checked list card followed by a full-width "Book {Service} Repair" button that opens the booking dialog with the appliance preselected.
3. **Given** an unknown slug, **Then** the branded 404 page is returned.
4. **Given** the header on any detail page, **Then** "Services" is marked current.

### Edge Cases

- 320px: no horizontal overflow; long type chips wrap.
- Job and guide photos are placeholders shared across services in the design (tracked in BACKLOG).

## Requirements *(mandatory)*

- **FR-001**: `src/app/services/[slug]/page.tsx` with `generateStaticParams` (9 slugs, `dynamicParams = false`) and `generateMetadata`.
- **FR-002**: Per-service content in `src/content/service-details.ts`, typed, keyed by service slug.
- **FR-003**: Reuse shared blocks: `PageHero`, `Faq` (custom title), post card (moved to `sections/shared`).
- **FR-004**: One `h1`; problems are a list; jobs and guides are lists of articles.

## Success Criteria *(mandatory)*

- **SC-001**: Visual parity with the exports at 375 / 768 / 1280px (refrigerator as reference).
- **SC-002**: tsc / lint / build pass; 9 static detail routes generated; interaction checks pass; no regressions on Home / About / Services.
