# Feature Specification: Real Recent Jobs

**Feature Branch**: `018-real-recent-jobs` | **Created**: 2026-12-12 | **Status**: In progress
**Input**: "Add these photos to Recent Jobs, at a professional level: prepare SEO copy and place it with the photos."

The client sent photos and short notes for 34 finished repairs (`source-notes.md`). The photos are converted to WebP in
`public/images/jobs/`. This feature replaces the design placeholder jobs everywhere with the real ones.

## Fact sources

| Fact | Source | Rule |
| --- | --- | --- |
| Problem, cause, repair, parts, warranty, OEM | Client note | Only what the note says or what a photo plainly shows (new part in its box, cracked glass, lint) |
| Brand, appliance type | Note, photo (badge on the appliance) | No brand when neither shows one (disposal, induction range, job-26 dryer) |
| Town, date, time on site, visit type | Not supplied | Town defaults to "Baltimore County, MD"; the rest is hidden until the client supplies it |
| How a part works, prevention tips | General appliance knowledge | Written as general ("can", "on many models"), never as a measurement from the job |

## Scope

- **Published (27)**: job-01–04, 06–11, 13–20, 22, 25–30, 33, 34.
- **Pending (7)**, kept out until the client answers (see Open questions):
  - job-05 and job-23: no note.
  - job-12, 21, 24, 31 and 32: the note names the symptom but not the repair.

## User Scenarios & Testing

### User Story 1: Browse real proof of work (P1)
A homeowner opens `/jobs`, filters to their appliance and opens a job.

1. **Given** `/jobs`, **Then** 27 real job cards show a two-photo strip (first and last photo, with stage tags), the
   location, the title and a one-line symptom. The whole card links to the job.
2. **Given** the appliance chips (All, Refrigerators, Washers, Dryers, Dishwashers, Ranges & Ovens, Disposals), **When**
   one is pressed, **Then** only that group shows. The chip is `aria-pressed`, and the new count is announced politely.
   All cards are in the server HTML ("All" is the default).

### User Story 2: Read a job case study (P1)
1. **Given** `/jobs/<slug>`, **Then** the hero shows the cover photo, `h1` "`<title>` in Baltimore County", a summary,
   the location, the warranty when known and a link to the brand page.
2. The gallery shows every photo in story order, each with a stage tag and a caption. Alt text is "`<title>` —
   `<caption>`".
3. The timeline shows "Reported problem → Diagnosis → Repair". It is followed by "Parts replaced" ("No parts
   replaced" when empty) and an optional "Homeowner tip".
4. The Job Summary lists only known facts. The warranty falls back to "See your invoice".
5. Related jobs: same appliance first, then same brand, then the rest.

### User Story 3: Real jobs across the site (P2)
1. Home "Recent Completed Appliance Repair Jobs" shows the first three real jobs.
2. Each service page shows up to three real jobs for that appliance. If there are none, it shows related appliances
   under the heading "Related Repair Jobs".
3. Brand pages and brand job counts use the real jobs. Brands without jobs keep the empty state.

## Requirements
- **FR-001** Jobs live in `src/content/jobs.ts` (`JOB_LOG`). Copy follows the brand voice and the local-voice rule:
  "we/us", never "our technicians" or "our team".
- **FR-002** Photo folders are named after the job slug (`/images/jobs/<slug>/cover.webp`, `1.webp`…), which gives
  descriptive image URLs.
- **FR-003** `<title>` = job title (the template adds the brand). Meta description = summary (≤ 160 characters).
  OpenGraph title, description and type are set. Image, URL and JSON-LD wait for the domain (BACKLOG).
- **FR-004** The design placeholder jobs, `RECENT_JOBS`, the service-page `jobs` arrays and their unused photos are removed.
- **FR-005** Only the job filter is a new client island. The cards stay shared (`JobPhotoCard`, `JobCoverCard`).

## Success Criteria
- **SC-001** No invented facts: every claim traces to `source-notes.md`, a photo or general knowledge.
- **SC-002** tsc / lint / build / Prettier pass. All 27 job pages are prerendered. No layout regressions at 320–1440px.
- **SC-003** axe shows no new violations on `/jobs`, a job page, Home and a service page.

## Open questions (client)
- Towns and dates per job (cards show "Baltimore County, MD" until then).
- What was repaired on job-12 (Maytag dryer, lint and burnt wiring), 21 (KitchenAid F1E0/F2E1), 24 (Frigidaire panel),
  31 (Samsung oven) and 32 (LG Er FF). What job-05 and job-23 are.
- job-34 (Samsung FlexWash) had no note of its own. Its copy follows the job-29 note ("drain filter blockages") and the
  photos.
