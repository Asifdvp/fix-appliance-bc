# Spec: One Question, One Page (FAQ)

**Status**: Implemented · **Date**: 2026-12-23

## Why

The client found repeated FAQ questions (washer #1/#5, dryer #1/#5 and #2/#6, dishwasher, cooktop, disposal). A full
scan found 119 FAQ items on 21 pages: 16 questions word for word on several pages ("Which areas do you serve?" ×6,
the warranty question ×9), 4 town templates, and many repeated answers. Repeated Q&A thins every page for search and
gives answer engines nothing page-specific to quote.

## Rules

- A question lives on one page: the one that owns its topic. Fee, same day, warranty, appliances and brands → Home;
  coverage → Service Area; who we are and hours → About; booking → Contact; quotes and first visits → Recent Jobs.
- Service, town and brand pages ask only what is specific to them. Answers lead with the direct answer and use real
  jobs (`jobs.ts`) as examples. No repair prices (owner, 2026-12-23: only the $79 diagnostic is published).
- Answers built from data where the data exists: jobs per appliance, town jobs, ZIP codes, distance from the base,
  main towns per county.
- The build fails on a repeated question or answer anywhere, or on two questions on one page that share half their
  keywords.
- Every FAQ section emits FAQPage JSON-LD of exactly the visible questions.

## Out of scope

Brand page FAQs (Bosch, InSinkErator questions move there with the brand page work), new pages (/warranty,
/appliance-repair-cost, blog posts) and the Contact photo question (booking photo upload).
