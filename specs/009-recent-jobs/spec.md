# Feature Specification: Recent Jobs Page

**Feature Branch**: `009-recent-jobs` | **Created**: 2026-10-23 | **Status**: Implemented
**Input**: "Plan every remaining screen, split it into tasks and build it professionally."

## User Scenarios & Testing

### User Story 1 — Browse proof of work (P1)
A homeowner opens `/jobs`, scans the 12 finished repairs and opens one.

**Acceptance Scenarios**
1. **Given** `/jobs`, **Then** the hero shows Home › Recent Jobs, eyebrow "Proof of work", the only `h1`
   "Recent Appliance Repair Jobs in Baltimore County", lead and four trust points.
2. **Given** the grid, **Then** 12 job cards (1 column on phones, 2 on tablets, 3 on desktop) show two tagged photos
   (Before / During / After), town, title, symptom and "View Job Details"; the whole card links to `/jobs/<slug>`.
   Jobs with one photo show it full width; jobs without photos show the appliance image.
3. **Given** the page end, **Then** the shared reviews block and a six-question jobs FAQ follow.

## Requirements
- **FR-001** Jobs come from `JOB_LOG` (`src/content/jobs.ts`); FAQ from `src/content/faq.ts`.
- **FR-002** The photo card is shared with the home page (`sections/shared/JobPhotoCard`).

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; no regressions on home.
