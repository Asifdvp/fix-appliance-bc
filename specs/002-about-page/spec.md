# Feature Specification: About Page

**Feature Branch**: `002-about-page`
**Created**: 2026-10-20
**Status**: Ready for planning
**Input**: User description: "Build the About page from the design (desktop + mobile exports), professional quality on both."

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Verify the company is trustworthy (Priority: P1)

A homeowner comparing repair companies opens `/about` to check experience, credentials, warranty and the people
who will come to their home, then books or calls.

**Why this priority**: The About page exists to turn doubt into a booking.

**Independent Test**: Open `/about` at 375px, 768px and 1280px; every section renders with the design's copy and
order, and booking/call actions remain one tap away (bottom bar on phones, header on desktop).

**Acceptance Scenarios**:

1. **Given** `/about`, **Then** sections render in order: Page hero, Numbers, Certifications, Story & timeline, Mission, Team, Comparison, Warranty & commitments, Reviews, FAQ.
2. **Given** the page hero, **Then** it shows a breadcrumb (Home › About Us), eyebrow, the single `h1`, lead paragraph and four trust points over the technician photo.
3. **Given** a phone, **Then** stats are a 2×2 grid of tinted cards; on desktop they form one band with four columns divided by rules.
4. **Given** the comparison section on a phone, **Then** each row shows its category label (Price, Certification, Parts, Warranty, Diagnostic fee, Scheduling) above the two answers; on desktop it is a two-column table.
5. **Given** the FAQ, **Then** seven About-specific questions behave like the home FAQ (first open, single open).

### User Story 2 — Navigate and book from About (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the header on `/about`, **Then** the "About" nav link is marked current (`aria-current="page"`, brand colour + underline) on desktop and in the mobile menu.
2. **Given** any `#book` link or the action bar, **Then** the shared booking dialog opens.

### Edge Cases

- Team photos are not supplied: show a designed placeholder (initials) instead of an empty slot; keep real `alt`-ready image support in the data.
- 320px width: no horizontal scroll; comparison rows wrap cleanly.
- Reduced motion: no reveal animation.

## Requirements *(mandatory)*

- **FR-001**: Route `/about` with page metadata (title, description).
- **FR-002**: A reusable `PageHero` component (breadcrumb, eyebrow, h1, lead, trust row, photo) for all inner pages.
- **FR-003**: All About copy and data live in `src/content/about.ts`; shared facts (phone, rating) come from constants.
- **FR-004**: Reviews and FAQ blocks are shared with the home page (no duplicated markup); FAQ takes its items as a prop.
- **FR-005**: Desktop header nav shows the current page.
- **FR-006**: Exactly one `h1`; section titles `h2`; card titles `h3`; the timeline is an ordered list; the comparison is a semantic table on desktop and an accessible list on phones.

## Success Criteria *(mandatory)*

- **SC-001**: Visual comparison with the desktop/mobile exports at 375 / 768 / 1280px shows no unintended deviation.
- **SC-002**: `tsc`, `lint`, `build` pass; interaction checks (menu, dialog, FAQ, carousel) pass on `/about`.
- **SC-003**: No horizontal overflow at 320px and 375px.

## Assumptions

- Desktop data wins where exports differ (e.g. story photo: desktop kitchen photo; comparison wording).
- Business facts in the design (license and certificate numbers, BBB A+, $2M insurance, staff names, 12,400+ repairs, 92% first-visit fix) are used as provided and **must be confirmed by the owner before launch** (tracked in `BACKLOG.md`).
