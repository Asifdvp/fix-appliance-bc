# Feature Specification: Brands Page

**Feature Branch**: `007-brands-page` | **Created**: 2026-10-23 | **Status**: Implemented
**Input**: "Build the Brands page, then Brand detail, with spec-kit and agents, best practice like before."

## User Scenarios & Testing

### User Story 1 — Find my brand (P1)
A homeowner opens `/brands`, scans the 16 brands we repair and opens their brand's page.

**Acceptance Scenarios**
1. **Given** `/brands`, **Then** the hero shows breadcrumb (Home › Brands), eyebrow "Brands we repair", the only `h1`
   "We Repair All Major Appliance Brands", lead and four trust points over the technician photo.
2. **Given** the grid, **Then** 16 brand cards (2 columns on phones, auto-fill ≥260px on desktop) show a logo (6 brands)
   or a wordmark, name, Built-in/Everyday tag, appliance list and recent-job count; each links to `/brands/<slug>`.
3. **Given** "Don’t See Your Brand?", **Then** Book (opens the booking dialog) and Call buttons are shown.
4. **Given** the FAQ, **Then** four brand questions use the shared accordion (first open).

### Edge Cases
- 320px: cards stay two columns without overflow; long names (InSinkErator) wrap.
- Logos are manufacturer marks and are never recoloured.

## Requirements
- **FR-001** Content only from `src/content/brands.ts` and `src/content/faq.ts`.
- **FR-002** Server components only; FAQ reuses `sections/shared/Faq`.
- **FR-003** Brand card is a single link with an accessible name ("View <Brand> repairs").

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; no regressions.
