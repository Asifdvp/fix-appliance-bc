# Plan: Brand FAQs, Brand Schema, Real Hero Photos and Small Fixes

- `src/content/brand-faqs.ts` — `BRAND_PAGE_FAQS`; `faq-index.ts` registers them under `ROUTES.brand(slug)`.
- `src/shared/lib/seo.ts` — `serviceJsonLd({ brands })` adds `brand: Brand[]`.
- `src/content/jobs.ts` — `jobPhoto(job)` and `heroPhoto(job?)`, used by the brand, service and town pages (three call
  sites, so the helper earns its place).
- `src/app/brands/[slug]/page.tsx` — Service JSON-LD, hero and social image, `<Faq>` after the jobs.
- `src/app/services/[slug]/page.tsx` — hero and social image from `getServiceJobs`.
- `src/content/service-faqs.ts`, `src/constants/index.ts`, `src/app/not-found.tsx` — the small fixes.
