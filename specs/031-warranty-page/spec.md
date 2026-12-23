# Spec: Warranty Page

**Status**: Implemented · **Date**: 2026-12-23

## Why

The client's review (2026-12-23) set out eight warranty and service terms. They are now on the Terms of Service,
About and FAQ (spec 025), but spread across pages. One page that states them plainly answers "appliance repair
warranty" searches and gives AI answers a single source for the warranty facts (SEO plan, new page 4).

## Rules

- `/warranty`: hero lead = the warranty terms; sections for what is covered, what is not, how to make a request, and
  parts, fees and quotes. Every term is read from `WARRANTY`, `PARTS` and `FEE_TERMS`; nothing is restated.
- FAQ: four questions no other page answers (invoice period, new clogs, customer parts, cost of a warranty visit),
  in `PAGE_FAQS` so the duplicate check covers them. Answers stay within the owner's wording.
- In the sitemap; the footer's warranty line links to it on every page.

## Out of scope

Lawyer review of the terms (BACKLOG).
