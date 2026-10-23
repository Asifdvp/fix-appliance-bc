# Tasks: About Page

## Phase 1: Shared foundations

- [x] T001 Move Reviews/ReviewsCarousel/Faq/FaqAccordion to `src/sections/shared/`; Faq takes `items`; update Home imports
- [x] T002 Amend constitution (1.1.0): sections may import from `sections/shared`
- [x] T003 [P] Icons: DocumentIcon, WrenchIcon, UserIcon
- [x] T004 [P] `PageHero` (breadcrumb, eyebrow, h1, lead, trust row, photo)
- [x] T005 [P] `NavLinks` client component — current page in desktop header
- [x] T006 [P] Copy story photo to `public/images/photos/kitchen-stainless-suite.jpg`

## Phase 2: US1 — About content (P1)

- [x] T007 `src/content/about.ts` (stats, certifications, timeline, mission, team, comparison, warranty, commitments, FAQ)
- [x] T008 [P] AboutStats
- [x] T009 [P] Certifications
- [x] T010 [P] Story + timeline
- [x] T011 [P] Mission
- [x] T012 [P] Team
- [x] T013 [P] Comparison
- [x] T014 [P] Warranty + commitments
- [x] T015 `src/app/about/page.tsx` composing all sections + metadata

## Phase 3: Verification

- [x] T016 tsc / lint / build
- [x] T017 Screenshots 375 / 768 / 1280 vs exports; fix deviations
- [x] T018 Interaction checks on `/about`; BACKLOG + memory update
