# Feature Specification: Services Page

**Feature Branch**: `003-services-page`
**Created**: 2026-10-20
**Status**: Ready for planning
**Input**: "Build the Services overview page from the design (desktop + mobile), professional quality."

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Find my appliance and continue (Priority: P1)

A homeowner opens `/services`, finds their appliance among nine cards, recognises the symptom and either opens that
service's detail page or books.

**Independent Test**: At 375 / 768 / 1280px all nine cards render with image, name, models, three symptoms and a
"View … Service" link to `/services/<slug>`; booking stays one tap away.

**Acceptance Scenarios**:

1. **Given** `/services`, **Then** sections render: Page hero (rating row, h1, four trust points), Service grid, Brand strip, Why choose us (six tiles), Reviews (subtle ground), FAQ, and — on phones/tablets only — a closing "Appliance acting up?" CTA.
2. **Given** the page hero, **Then** the rating row shows 5 stars, "5.0 Star Rated" and a "115+ Google Reviews" link to `#reviews`.
3. **Given** a service card, **When** its button is activated, **Then** it navigates to `/services/<slug>` (detail pages are a later feature).
4. **Given** the header, **Then** "Services" is marked as the current section.

### Edge Cases

- 320px: no horizontal overflow; long symptom chips wrap.
- Desktop hides the closing CTA (as in the desktop export); phones show it.

## Requirements *(mandatory)*

- **FR-001**: Route `/services` with metadata.
- **FR-002**: Service card and brand strip are shared components used by Home and Services (no duplicated markup).
- **FR-003**: `PageHero` supports a rating row in place of the eyebrow.
- **FR-004**: Data from `src/content` (services, perks, faq, brands); no hard-coded business facts in sections.

## Success Criteria *(mandatory)*

- **SC-001**: Visual parity with the exports at 375 / 768 / 1280px.
- **SC-002**: tsc / lint / build pass; interaction checks pass on `/services` and Home has no regressions.
