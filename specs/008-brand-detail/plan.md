# Implementation Plan: Brand Detail Pages

- **Data**: `BRAND_PROFILES` (007) + `APPLIANCE_ISSUES` and `APPLIANCE_PROBLEMS` keyed by service slug
  (`src/content/brand-problems.ts`) + `BRAND_JOBS` (`src/content/jobs.ts`). Helpers `getBrand`, `getBrandJobs`.
- **UI**: `PageHero` (new optional `actions` slot, phones only) → `sections/brand/BrandAppliances` →
  `BrandProblems` (server shell + `ProblemTabs` client island + aside) → `BrandJobs` → `OtherBrands`.
- **Images**: appliance PNGs from `services.ts`; job covers from `/images/work/` (two new design photos added).

## Change 2026-12-24: brand-specific problems instead of generic tabs

The six generic problems per appliance (`ProblemTabs`) were the same on every brand page with that appliance and made
up about 40% of each page's text. `BrandProblems` now shows the brand's own `about`, `issues` and `more` copy (the
former `BrandAbout` section) beside the same aside; `ProblemTabs`, `BrandAbout` and the `problems` lists in
`APPLIANCE_PROBLEMS` were removed. The appliance cards still link to the service pages, which hold the detailed lists.
