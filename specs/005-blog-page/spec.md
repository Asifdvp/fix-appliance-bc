# Feature Specification: Blog Page

**Feature Branch**: `005-blog-page` | **Created**: 2026-10-21 | **Status**: Implemented
**Input**: "Build the Blog page from the design (desktop + mobile), professional quality."

## User Scenarios & Testing

### User Story 1 — Browse care & repair guides (P1)

A homeowner opens `/blog`, scans 14 guides by category and appliance, and opens one (`/blog/<slug>`, built in the next feature).

**Acceptance Scenarios**
1. **Given** `/blog`, **Then** a page hero (breadcrumb Home › Blog, eyebrow "Expert advice & insights", h1 "Appliance Care & Repair Guides", lead, four trust points) is followed by a grid of 14 article cards (1 / 2 / 3 columns).
2. **Given** a card, **Then** it shows cover, category badge (Maintenance = brand, Troubleshooting = amber, Homeowner Tips = green), appliance badge (ink), read time • date, title, excerpt and "Read Full Guide"; the whole card links to `/blog/<slug>`.
3. **Given** the header, **Then** "Blog" is marked as the current page.

### Edge Cases
- 320px: no horizontal overflow; two badges wrap.

## Requirements
- **FR-001** `/blog` route + metadata. **FR-002** All posts in `src/content/blog.ts` (listing fields, author, body sections, related-post rule) so the Blog Post page needs no new data.
- **FR-003** Home "Latest guides" links point at the same slugs as the blog.

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; no regressions.
