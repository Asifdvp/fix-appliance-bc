# Implementation Plan: Services Page

**Branch**: `003-services-page` | **Date**: 2026-10-20 | **Spec**: [spec.md](./spec.md)

## Summary

Compose `/services` mostly from existing parts. Extract the home ServiceCard and BrandStrip into `sections/shared`,
give the card an `action` mode (`book` → `#book` with appliance prefill, `detail` → `/services/<slug>`), extend
`PageHero` with a rating row, and add two Services-only sections: Why Choose Us (perk tiles) and a phone-only
closing CTA.

## Constitution Check

All principles hold: tokens only, mobile-first, server components only (no new client code), data in `src/content`,
shared blocks in `sections/shared` (constitution 1.1.0). No new dependencies.

## Structure

```text
src/app/services/page.tsx
src/sections/shared/ServiceCard.tsx      ← from sections/home/Services.tsx
src/sections/shared/BrandStrip.tsx       ← from sections/home/BrandStrip.tsx
src/sections/shared/Reviews.tsx          + tone prop
src/sections/services/ServiceGrid.tsx, WhyChooseUs.tsx, BookCta.tsx
src/shared/components/PageHero.tsx       + rating row
src/types / content/services.ts          + shortName per service ("View Oven Service")
```
