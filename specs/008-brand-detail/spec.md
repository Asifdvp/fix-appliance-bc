# Feature Specification: Brand Detail Pages

**Feature Branch**: `008-brand-detail` | **Created**: 2026-10-23 | **Status**: Implemented
**Input**: "Build the Brand detail page after Brands, best practice like before."

## User Scenarios & Testing

### User Story 1 — Brand-specific repair info (P1)
A homeowner opens `/brands/<slug>`, sees which of that brand's appliances we fix, the common problems per appliance,
recent jobs for the brand, and books or calls.

**Acceptance Scenarios**
1. **Given** `/brands/whirlpool`, **Then** the hero shows Home › Brands › Whirlpool, "Whirlpool appliance repair",
   the only `h1` "Whirlpool Repair in Baltimore County", the brand lead and four trust points; phones add Book/Call.
2. **Given** "What we fix", **Then** one card per brand appliance links to `/services/<appliance>` (row cards on phones,
   tiles on desktop).
3. **Given** "Common problems", **Then** a tab list (one tab per appliance, arrow-key navigation) shows six problems with
   description, usual fix and a "Same day" / "1–2 days" badge; a dark aside offers "Book <Brand> Repair" and Call.
4. **Given** "Proof of work", **Then** the brand's jobs are shown, or an empty state with Book when it has none.
5. **Given** "Other Brands We Repair", **Then** pills link to the other 15 brand pages.
6. **Given** an unknown slug, **Then** the branded 404 page is returned.

## Requirements
- **FR-001** `/brands/[slug]` statically generated for all 16 brands (`dynamicParams = false`) with per-brand metadata.
- **FR-002** Only the problem tabs are a client island; everything else is server-rendered.
- **FR-003** Tabs follow the WAI-ARIA tabs pattern (roving tabindex, ←/→/Home/End, `aria-controls`).

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; 16 routes.
