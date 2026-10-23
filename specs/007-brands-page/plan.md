# Implementation Plan: Brands Page

- **Data**: extend `src/content/brands.ts` with `BRAND_PROFILES` (slug, name, tier, appliances, lead, optional logo);
  job counts come from `BRAND_JOBS` in `src/content/jobs.ts`; `BRAND_FAQS` in `src/content/faq.ts`.
- **Routes**: `ROUTES.brand(slug)`.
- **UI**: `PageHero` (eyebrow, size lg) → `sections/brands/BrandGrid` → `sections/brands/BrandCta` → shared `Faq`.
  The card mark (logo image or wordmark) is local to `BrandGrid`; `PageHero` gains a `base` (400px) size.
- **Constitution**: token-only styling, mobile first (base = mobile export, `lg` = desktop), server components, WCAG 2.2 AA.
