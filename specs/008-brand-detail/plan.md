# Implementation Plan: Brand Detail Pages

- **Data**: `BRAND_PROFILES` (007) + `APPLIANCE_ISSUES` and `APPLIANCE_PROBLEMS` keyed by service slug
  (`src/content/brand-problems.ts`) + `BRAND_JOBS` (`src/content/jobs.ts`). Helpers `getBrand`, `getBrandJobs`.
- **UI**: `PageHero` (new optional `actions` slot, phones only) → `sections/brand/BrandAppliances` →
  `BrandProblems` (server shell + `ProblemTabs` client island + aside) → `BrandJobs` → `OtherBrands`.
- **Images**: appliance PNGs from `services.ts`; job covers from `/images/work/` (two new design photos added).
