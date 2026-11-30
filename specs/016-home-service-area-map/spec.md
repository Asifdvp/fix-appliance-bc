# Feature Specification: Home Service Area with Google Map

**Feature Branch**: `016-home-service-area-map` | **Created**: 2026-11-30 | **Status**: Implemented (Maps key pending)

## Context
The designer delivered `fix-appliance/Home — desktop (updated)-html (1)/` (with `Header.dc.html`, `Footer.dc.html`) and
`fix-appliance/Home — mobile (390px)-html (1)/`. Every file was line-diffed against the previous Home export
(`fix-appliance/home/`, see `specs/013`).

**Findings**
- Assets: same files as before; no new images.
- Home page: only the Service Area section changed.
  - Desktop: one card, copy (5fr) beside a Google map (7fr, min 460px) with a "Based in Reisterstown, MD" chip
    top-left. New intro paragraph. Bottom row: primary "View Full Service Area" button and "Call (443) 707-6173" link.
  - Phone: the map (240px) sits on top of the same card; the button becomes a full-width 48px primary button.
  - Removed on both: the ZIP-check card ("Not sure if we service your area?").
- Header: a new nav item "Service Area" between Brands and About. Footer: "Service Area" links to a new Service Area
  page (`ServiceArea.dc.html`, `ServiceAreaMobile.dc.html`), which is **not** part of this delivery.
- The client asked for a real, interactive Google map that opens in Google Maps and never shows a private address
  (client, 2026-11-08, #4).

## Decisions
| Topic | Export | Site |
| --- | --- | --- |
| Heading | "…Baltimore County & Surrounding Areas" | `AREA_LINE` (client's five counties) |
| Towns | Sample list (Randallstown, Catonsville, …) | Client's list (brief, 2026-10-30) |
| Intro | "…Baltimore County and nearby Westminster…" | Same tone, no new coverage claim |
| Primary button | "View Full Service Area" → Service Area page | "Book a Repair" until that page exists |
| Map | Keyless embed of "Baltimore County, MD" | Maps JavaScript API with a marker per town; keyless embed without a key |
| Chip | Label | Same label, links to Google Maps (business profile once known) |
| Nav / footer | Service Area page | `ROUTES.area` = `/#area` until the page exists |

## Acceptance Scenarios
1. **Given** `/` at 1024px and up, **Then** the card shows copy left and the map right; at phone width the map is on top.
2. **Given** no Maps key or Map ID, **Then** a Google embed shows the area and no Maps library or script is loaded.
3. **Given** a key and Map ID, **Then** the library and Maps script load only when the section nears the viewport, and
   every town has a marker with a larger one on Reisterstown; no street address is shown. If Google rejects the key,
   the embed replaces the map.
4. **Given** the chip, **Then** it opens Google Maps in a new tab and has a ≥44px hit area.
5. **Given** the desktop header at 1024–1279px, **Then** seven nav links fit on one row (phone pill hidden; the top bar
   shows the number).
6. **Given** any "Book a Repair" link without JavaScript, **Then** it jumps to the area card, which shows the phone.

## Requirements
- **FR-001** Towns, coordinates, intro and embed URL live in `src/content/service-area.ts`; links in `src/constants`.
- **FR-002** One new token `--shadow-chip`, also in `tokens.json`.
- **FR-003** New dependency `@vis.gl/react-google-maps` (justified in the plan).

## Out of Scope
The Service Area page (waiting for its export), the Google Business Profile link and the Maps API key (BACKLOG).
