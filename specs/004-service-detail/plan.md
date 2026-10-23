# Implementation Plan: Service Detail Pages

**Branch**: `004-service-detail` | **Date**: 2026-10-20 | **Spec**: [spec.md](./spec.md)

## Summary

One dynamic, statically generated route renders nine service pages from typed data extracted from the design's
service data file. Shared pieces are generalised rather than duplicated.

## Decisions

1. **Data** — `SERVICE_DETAILS: Record<slug, ServiceDetail>`; product image and booking label come from `SERVICES`
   so a service is defined once. Design photos (data URIs) were extracted to `public/images/work/`.
2. **PageHero** — `compact?: boolean` replaced by `size?: "sm" | "md" | "lg"` (360 / 420 / 440px desktop min-height).
3. **Faq** — accepts `title`; **PostCard** moves from `sections/home/Guides` to `sections/shared/PostCard` and
   accepts free-form categories (unknown categories use the brand tone, as in the design).
4. **Problems** — one `<ul>` styled as a checked card list on phones and a two-column paragraph grid on desktop.
5. **Jobs** — service job cards include the brand chip; not linked (no job detail data yet).

## Structure

```text
src/app/services/[slug]/page.tsx
src/content/service-details.ts
src/sections/service-detail/ServiceOverview.tsx, ServiceProblems.tsx, ServiceJobs.tsx, ServiceGuides.tsx
src/sections/shared/PostCard.tsx, Faq.tsx (+title)
src/shared/components/PageHero.tsx (size)
public/images/work/*.jpg
```

## Constitution Check

PASS — tokens only, mobile-first, server components only, content in `src/content`, shared blocks in `sections/shared`.
