# Implementation Plan: SEO Foundation

**Spec**: [spec.md](./spec.md) | **Date**: 2026-12-12

| Area | File(s) | Change |
| --- | --- | --- |
| Domain | `src/constants/index.ts` | `SITE_URL` (env override), `absoluteUrl()`, `GOOGLE_PROFILE_HREF` (GBP CID), `SAME_AS` |
| Helpers | `src/shared/lib/seo.ts`, `src/shared/components/JsonLd.tsx` | `pageMetadata()` (canonical, OG, Twitter, title cap, noindex); JSON-LD builders; safe serializer |
| Layout | `src/app/layout.tsx` | Short title template, default OG/Twitter, site-wide business JSON-LD |
| Pages | every `src/app/**/page.tsx` | `pageMetadata()`; service SEO copy in `SERVICE_SEO` (`src/content/service-details.ts`) |
| Routes | `src/app/sitemap.ts`, `src/app/robots.ts` | New |
| Schema | `PageHero`, `PostHero`, `JobHero`, `services/[slug]`, `blog/[slug]` | BreadcrumbList, Service, Article |
| Content | `src/content/blog.ts`, `ServiceGuides.tsx`, `service-details.ts`, `types` | `isWrittenPost`, `getWrittenPosts`, `seoTitle`; dead `guides` data removed |
| Links | `ServiceOverview.tsx` | "Brands we repair" chips → brand pages (44px touch targets below `lg`) |
| Assets | `public/images/og/default.jpg` | 1200×630 crop of a real job photo (no people, no personal items) |
| Deps | `package.json`, `package-lock.json` | Next.js / eslint-config-next 16.4.6, `npm audit fix` |

## Constitution check
- The constitution deferred canonical/sitemap/JSON-LD "until all pages exist": all pages now exist (specs 001–018).
- No new runtime dependency; server components only; no new design tokens; content stays in `src/content`.

**Verification**: `npx tsc --noEmit`, `npm run lint`, `npm run build`; local crawl of every URL (status, canonical,
title/description length, one `h1`, alt text, JSON-LD parse, broken links); Google Rich Results Test on the JSON-LD;
Lighthouse (mobile) on Home, a service page and a job page.
