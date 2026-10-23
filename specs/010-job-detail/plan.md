# Implementation Plan: Job Detail Pages

- **UI**: `sections/job-detail/JobHero` → `JobWork` (server shell: `JobGallery` client island, steps, parts,
  technician, summary aside, brand card) → `RelatedJobs` (re-uses the brand page's job card, moved to
  `sections/shared/JobCoverCard`) → shared `CtaBanner` (generalised from `brands/BrandCta`).
