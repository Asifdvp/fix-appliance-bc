# Feature Specification: About Page Design Update

**Feature Branch**: `014-about-design-update` | **Created**: 2026-11-06 | **Status**: Implemented (owner content pending)

## Context
The designer delivered `fix-appliance/about/About — desktop · REVISED (client feedback)-html/` and
`About — mobile · REVISED (client feedback)-html/`. They were compared with the live page at 1440 and 390px.

**Findings**
- Images: the export uses only the hero photo and the logo, both already in `public/images`. "Owner photo", "Service
  vehicle" and "Tools & equipment" are grey placeholders; `[Owner Name]` and the bio are bracketed placeholders.
- `Header.dc.html` and `Footer.dc.html` are byte-identical to the Home export (see `specs/013`): no global change.
- Section order changes to: hero, stats, story + owner, values, qualifications, warranty, programs, reviews, FAQ.
- New: owner card, photo tiles, dark values band (replaces Mission and What Sets Us Apart), programs section
  `#giving-back`, compact reviews (no summary card on desktop, initials instead of photos).
- Removed: "how we work" timeline (its content moves to What You Can Expect), comparison section, `$79` stat.

## Source of Truth for Facts
The export repeats facts the client's latest email overrides. The email wins:

| Topic | Export | Site |
| --- | --- | --- |
| Credentials | EPA 608, Licensed, Liability Insurance | EPA Section 608 only |
| Warranty | 90 days, extended on select repairs | 90 days to 1 year, covered repairs free |
| Diagnostic fee | "generally $79, credited" | $79, fully applied, not an extra charge |
| Rating | 115+ verified | 167 (Google Business Profile) |
| Values | Includes "We show up when we say we will" | The five values named in the email; no arrival promise |
| Mission | No statement | Client's message kept as the intro of the values band |

## Acceptance Scenarios
1. **Given** `/about`, **Then** sections follow the new order with no grey placeholder or bracketed text on the page.
2. **Given** `OWNER` is `null`, **Then** a company photo fills the column; **when** it is set, the owner card replaces it.
3. **Given** `STORY.gallery` is empty, **Then** no tiles render; **when** photos are added, two tiles appear.
4. **Given** Home program cards, **Then** they open `/about#giving-back`; both "Ask About…" buttons call `CONTACT.phone`.
5. **Given** other pages using `Reviews`, **Then** they keep the full variant.

## Requirements
- **FR-001** All copy lives in `src/content/about.ts`.
- **FR-002** One new token, `--color-navy` (`#0b2a6b`), for the veterans gradient, also listed in `tokens.json`.
- **FR-003** Heading order stays valid: one `h1`, section `h2`s, card `h3`s.

## Out of Scope
Owner details, real photos, real review texts (client material, BACKLOG).
