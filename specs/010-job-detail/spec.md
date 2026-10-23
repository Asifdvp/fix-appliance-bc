# Feature Specification: Job Detail Pages

**Feature Branch**: `010-job-detail` | **Created**: 2026-10-23 | **Status**: Implemented

## User Scenarios & Testing

### User Story 1 — Inspect one repair (P1)
A homeowner opens `/jobs/<slug>`, looks at the photos, reads what was found and fixed, and books a similar repair.

**Acceptance Scenarios**
1. **Given** `/jobs/fridge-not-cooling`, **Then** the hero (latest job photo) shows Home › Recent Jobs › title,
   "Completed" and appliance badges, the only `h1` "<title> in <town>", the repair summary and town / date /
   time on site / "<Brand> repair" link.
2. **Given** "Photos From This Job", **Then** a large photo with tag badge and caption, tag filter chips (All, Before,
   During, After… with counts) when more than one tag exists, and thumbnails when more than one photo is shown;
   jobs without photos show "Photos from this job are on the way".
3. **Given** "From Diagnosis to Fixed", **Then** three steps (Reported problem, Diagnosis, Repair), parts replaced and
   the technician card are shown.
4. **Given** the aside, **Then** "Job Summary" (appliance, brand, location, completed, time on site, visit, warranty)
   with "Book a Similar Repair" and Call, plus a link card to the brand page. On phones it follows the steps.
5. **Given** "Related Repair Jobs", **Then** three jobs (same brand or appliance first) and a closing CTA
   "Same Problem With Your <Appliance>?".
6. **Given** an unknown slug, **Then** the branded 404 page is returned.

## Requirements
- **FR-001** `/jobs/[slug]` statically generated for all 12 jobs (`dynamicParams = false`) with per-job metadata.
- **FR-002** Only the photo gallery is a client island; filter chips and thumbnails use `aria-pressed` and
  descriptive labels; the selected photo is announced politely.

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; 12 routes.
