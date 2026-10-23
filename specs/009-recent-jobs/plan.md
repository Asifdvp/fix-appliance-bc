# Implementation Plan: Recent Jobs Page

- **Data**: `JOB_LOG` gains the Job Detail fields (model, time on site, visit, technician, problem, diagnosis, repair,
  parts, tagged photos) from the design's Job Detail data; photos map to `/images/work/*`. Technicians move to
  `src/content/team.ts` (blog authors reuse them). Helpers `getJob`, `jobCover`, `getRelatedJobs` in `jobs.ts`.
- **UI**: `PageHero` → `sections/jobs/JobGrid` (shared `JobPhotoCard`, also used by home `RecentJobs`) → shared
  `Reviews` → shared `Faq` (`JOB_FAQS`).
- **Note**: the desktop export reuses the home before/after pairs on every card, the mobile export uses the job's own
  tagged photos. The job's own photos are used everywhere so the card matches the detail gallery.
