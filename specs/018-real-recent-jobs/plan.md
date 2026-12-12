# Implementation Plan: Real Recent Jobs

**Spec**: [spec.md](./spec.md) | **Date**: 2026-12-12

| Area | File(s) | Change |
| --- | --- | --- |
| Photos | `public/images/jobs/<slug>/` | Rename `job-XX` folders of published jobs to their slugs. Delete the 6 placeholder JPGs and unused `/images/work` photos |
| Types | `src/types/index.ts` | `JobLogEntry`: `brand`, `date`, `timeOnSite` and `visit` become optional. Add `summary`, `cover`, `warranty?` and `tip?`. Drop `Job`, `ServiceJob` and `ServiceDetail.jobs` |
| Data | `src/content/jobs.ts` | 27 real jobs; `JOB_FILTERS`; `getServiceJobs()`; `getRelatedJobs()` scored by appliance, then brand |
| Copy | `seo-content-writer` agents (3 batches) | Title, symptom, summary, problem, diagnosis, repair, parts and tip from the brief; reviewed against the notes |
| Listing | `src/sections/jobs/JobGrid.tsx`, `JobFilterGrid.tsx` (client) | Appliance chips with `aria-pressed` and a polite live count |
| Detail | `src/app/jobs/[slug]/page.tsx`, `JobHero`, `JobWork` | Metadata from the summary; optional facts hidden; warranty in the hero; tip callout; empty-parts state |
| Reuse | `RecentJobs` (Home), `ServiceJobs`, `service-details.ts` | Real jobs through `JobPhotoCard`; placeholder data removed |
| Docs | `BACKLOG.md`, `source-notes.md` | Pending jobs, towns/dates, job JSON-LD after the domain |

## SEO
- One `h1` per job with brand + appliance + problem + "in Baltimore County". The title tag puts the keyword first and
  the template appends the brand.
- Unique copy on every job page (problem, diagnosis, repair, tip ≈ 150–250 words) and descriptive alt text on every
  photo.
- Descriptive slugs and image folders.
- Internal links:
  - job → brand page;
  - job → related jobs;
  - service page → its jobs;
  - brand page → its jobs;
  - Home → three jobs.
- Deferred until the domain is known: canonical, OG image/URL, BreadcrumbList/Article JSON-LD and sitemap.

## Copy rules (brief: `seo-content-writer`)
- Facts come only from the note and the photos. General explanations stay generic.
- No warranty or OEM claim unless the note gives one. No towns, dates, prices or model numbers.
- Local voice; US English; Grade 8 reading level; no CTA in the copy (the page UI carries the CTAs).

**Verification**: `npx tsc --noEmit`, `npm run lint`, `npm run build`, Prettier. Screenshots of `/jobs` (with a
filter), a job page, Home and a service page at 390 / 1440. axe on the same pages.
