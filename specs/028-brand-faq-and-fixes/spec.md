# Spec: Brand FAQs, Brand Schema, Real Hero Photos and Small Fixes

**Status**: Implemented · **Date**: 2026-12-23

## Why

The audit (2026-12-22, P1/P2) found:

- Brand pages had no FAQ and no `Service` schema, while their "People also ask" results ask the same questions on
  every brand ("most common problem", "is it worth repairing", "who makes it").
- All 9 service pages used the same stock photo of a washer, the refrigerator page included.
- The disposal FAQ answered "Do you repair InSinkErator disposals?" with one line; it belongs on the InSinkErator page.
- The review count said 186; the Google Business Profile shows 192 (2026-12-23).
- The 404 page gave hours (8 AM – 8 PM every day) that do not match the business hours.

## Rules

- Each brand page has 2 FAQs of its own (`BRAND_PAGE_FAQS`, keyed by slug, registered in `PAGE_FAQS`, so the spec 024
  duplicate check covers them). Questions come from the plan's PAA and support keywords; answers use our jobs and the
  brand facts on the page. No price ranges: only the diagnostic fee.
- Brand pages emit `Service` JSON-LD with `brand` (both brands on Sub-Zero & Wolf).
- Brand, service and town pages show their first real job's cover in the hero and as the social image (`heroPhoto`,
  `jobPhoto`); a service without jobs uses its stand-in appliance's job (cooktop → range); pages with no job keep the
  stock photo.
- The disposal page gets a reset-button question in place of the InSinkErator one.
- `RATING.count` = 192; the 404 page reads its hours from `HOURS`.

## Out of scope

Brand + appliance sub-pages (`/brands/lg/refrigerator` and the like in the plan) and price content.
