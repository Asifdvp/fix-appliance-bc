# Plan: Keyword-Led Titles and Headings

- `src/types` — `BrandProfile.focus` and `headline` (replaces `seoTitle`).
- `src/content/brands.ts` — `focus` per brand from the plan; `brandHeading()` and `brandTitle()` next to `getBrand`.
- `src/app/brands/[slug]/page.tsx` — metadata from `brandTitle`, H1 from `brandHeading`, eyebrow = the brand's
  product line.
- `src/content/services.ts`, `service-details.ts` — range and cooktop names; `SERVICE_SEO` titles, optional `heading`
  and descriptions.
- `src/app/services/[slug]/page.tsx` — H1 from `heading` when set.
- `/services`, `/service-area`, `/about` — titles and descriptions from the plan.
