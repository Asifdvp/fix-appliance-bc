# Feature Specification: Home Page Design Update

**Feature Branch**: `013-home-design-update` | **Created**: 2026-11-05 | **Status**: Implemented

## Context
The designer delivered updated Home exports: `fix-appliance/home/Home — desktop (updated)-html/` (plus `Header.dc.html`
and `Footer.dc.html`) and `fix-appliance/home/Home — mobile (390px)-html/`. They were compared with the previous exports
(`fix-appliance/index (3).html`, `fix-appliance/mobil/index (4).html`) and with the live page at 1440, 768 and 390px.

**Findings**
- All 29 desktop and 25 mobile assets are byte- or pixel-identical to files already in `public/images` (re-encoded
  copies only). No new images, no new sizes for the logo (84 × 56 header, 66 × 44 phone header, 72 × 48 footer).
- Copy in the exports is still the old draft ("Licensed & Insured", "EPA 609", "115+", microwave, …). Copy is not taken
  from the exports: the client-approved text in `src/content` and `src/constants` stays (see BACKLOG, 2026-10-30).
- Real design changes, old → new:
  1. Service cards: the badge row is gone; the image is the first item.
  2. New "giving back" band: Support Our Veterans + Customer Loyalty Program cards. Desktop places it after About;
     the phone export places it after Recent Jobs.
  3. Recent Jobs (desktop): the "View Job Details" cue is removed; phones keep it.
  4. Footer: no social row, no "How It Works" (desktop), all nine services, phone without icon, button
     "Call to Schedule a Repair" without an arrow, no "Built with ♥", desktop rule above the bottom row,
     "Privacy Policy · Terms of Service", four equal columns.
  5. Header (desktop): "Services" is drawn without the dropdown chevron.
- Everything else (top bar, hero, brand strip, about split, process, reviews, service area, guides, FAQ, sticky bar) is
  unchanged between the old and new exports. Differences between the phone and desktop exports that already existed are
  resolved as before: desktop wins (CLAUDE.md).

## Acceptance Scenarios
1. **Given** the Home page at any width, **Then** service cards have no badge or empty badge slot.
2. **Given** the Home page, **Then** a band with two program cards follows the About section; each card is one link to
   the About page; desktop shows "Learn more →", phones do not; cards sit side by side once two 320px cards fit.
3. **Given** desktop, **Then** Recent Jobs cards on Home show location, title and symptom only, and the whole card is
   still a link; on phones the "View Job Details" cue remains; the Recent Jobs page keeps it at every width.
4. **Given** any page, **Then** the footer matches the new export (item 4) while keeping the approved copy (no email,
   "Contact" heading, warranty line).

## Requirements
- **FR-001** Program copy lives in `src/content/programs.ts`; icons `ShieldStarIcon`, `HeartOutlineIcon` in `src/shared/icons`.
- **FR-002** Token-only styling; no new tokens needed (`radius-panel`, `radius-field`, `shadow-card`, `brand-ink`).
- **FR-003** DOM order = visual order at every width (one placement for the band: after About, desktop wins).
- **FR-004** Footer link rows keep a 26px pitch (13px text, 10px gap), which meets WCAG 2.2 target-size spacing.
- **FR-005** The services dropdown in the desktop header stays (navigation feature); the chevron removal in the new
  header export is recorded as an open question for the client.

## Out of Scope
- Enlarging the mobile logo or the service-card images: the updated design keeps the old sizes; the client request is
  still open (BACKLOG).
- Copy, photos and data changes (pending client material).
