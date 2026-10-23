# Implementation Plan: About Page

**Branch**: `002-about-page` | **Date**: 2026-10-20 | **Spec**: [spec.md](./spec.md)

## Summary

Add `/about` built from the design exports using existing tokens and primitives. Introduce shared building blocks
that every inner page will reuse: `PageHero`, a dark `CheckItem` variant, a current-page aware desktop nav, and move
the Reviews and FAQ sections into `src/sections/shared/` so Home and About render the same components.

## Technical Context

Same stack as 001 (Next.js 16, React 19, Tailwind v4, TypeScript). No new dependencies.
Breakpoints: base = mobile export, `sm`/`md` = tablet layer (2-col grids), `lg` = desktop export.

## Constitution Check

| Principle | Compliance |
|---|---|
| I. Design fidelity | Tokens only; mobile eyebrow `#60a5fa` mapped to the `brand-300` token on dark grounds (design-system rule) |
| II. Mobile first | Separate mobile structures only where the export differs (stats cards, comparison rows, timeline) |
| III. Server first | Whole page is server-rendered; client islands are the existing FAQ accordion / carousel / nav highlight |
| IV. Content in data | `src/content/about.ts` |
| V. Accessibility | One h1, breadcrumb `nav` + `aria-current`, `<ol>` timeline, `<table>` comparison (desktop) |
| VII. Simplicity | Sections import only from `sections/shared` and `shared/` (constitution amended 1.1.0 to allow `sections/shared`) |

## Structure

```text
src/app/about/page.tsx
src/content/about.ts
src/sections/about/        AboutHero, AboutStats, Certifications, Story, Mission, Team, Comparison, Warranty
src/sections/shared/       Reviews (+ReviewsCarousel), Faq (+FaqAccordion)   ← moved from sections/home
src/shared/components/     PageHero, NavLinks (client, current page)
src/shared/icons           + DocumentIcon, WrenchIcon, UserIcon
public/images/photos/      technician-portrait (hero), kitchen-stainless-suite (story)
```

## Decisions

1. **Team photos** are missing in the design → initials placeholder on `brand-50` with an icon; `photo?: string` in data so real photos drop in later.
2. **Comparison**: one data set rendered twice — `<table>` (`hidden lg:table`) and a list (`lg:hidden`), each hidden from the other viewport, so screen readers get one structure per breakpoint.
3. **Reviews on About** reuse the home block unchanged (summary tile + carousel) for consistency.
