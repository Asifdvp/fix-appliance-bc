# Feature Specification: SEO Foundation

**Feature**: `019-seo-foundation` | **Created**: 2026-12-12 | **Status**: Implemented (branch `feature/seo-foundation`)
**Source**: Master SEO, AEO, GEO plan (Phase 1 — site launch and technical foundation).

## Goal
Every page is ready for indexing on `https://fixappliancebc.com` the day the site replaces the WordPress placeholder:
correct canonical URLs, a sitemap and robots file, complete share metadata, structured data Google validates, search
snippets that are not cut off, and no internal link that leads to a 404.

## Requirements
1. **Domain**: `SITE_URL` defaults to `https://fixappliancebc.com`; `NEXT_PUBLIC_SITE_URL` overrides it for staging.
2. **Canonical**: every indexable page has a self-referencing canonical; `og:url` matches it.
3. **Titles**: keyword first; the brand suffix " | Fix Appliance" is added only when the title stays ≤ 60 characters.
4. **Descriptions**: 110–158 characters; service pages open with the homeowner's problem and name the service call fee.
5. **Open Graph / Twitter**: type, url, title, description, site name, locale and a 1200×630 image (a real job photo)
   on every page; blog posts and jobs use their own cover.
6. **Sitemap** (`/sitemap.xml`): every indexable URL; no `lastmod` (no reliable dates).
7. **Robots** (`/robots.txt`): all crawlers allowed, `/api/` disallowed, sitemap listed.
8. **Structured data**:
   - one `HomeAndConstructionBusiness` node with `@id`, phone, town/ZIP address, hours, `areaServed`, offer catalog
     and `sameAs` (GBP, Facebook, Instagram, YouTube, TikTok), rendered once in the root layout;
   - `BreadcrumbList` on every page with a visible breadcrumb;
   - `Service` on each service page (provider → business `@id`);
   - `Article` on written blog posts only.
   - No self-serving `AggregateRating`, no `priceRange` or street address until the owner confirms them.
9. **Thin content**: blog posts without a written article are `noindex, follow` and left out of the sitemap.
10. **Internal links**: service-page guide cards link only to written posts (the 27 links to missing `/blog/*` pages are
    removed); service pages link to the brand pages that cover the appliance.
11. **Security**: Next.js 16.4.6 (fixes the advisories noted in BACKLOG); `npm audit` reports 0 vulnerabilities.

## Out of scope (waiting on the owner)
Street address and GBP address decision, final hours, warranty and OEM wording, towns and dates for jobs, owner name,
real reviews, booking delivery, GA4 ID, brand page consolidation (Wolf, Amana, Electrolux, InSinkErator).
