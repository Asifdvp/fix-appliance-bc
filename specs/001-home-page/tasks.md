# Tasks: Home Page

**Input**: Design documents from `/specs/001-home-page/`
**Prerequisites**: plan.md, spec.md
**Tests**: No automated test suite requested; each phase ends with `npm run lint` + `npm run build` and a visual check.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependencies)
- **[Story]**: US1 booking & contact, US2 trust content, US3 navigation

## Phase 1: Setup (cleanup + toolchain)

- [x] T001 Delete Margus sources: `src/sections`, `src/content`, `src/shared`, `src/app/(public)`, `src/app/about`, `src/app/api`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/icon.png`, `src/types/svg.d.ts`
- [x] T002 Delete Margus assets and files: `public/*`, `PROJECT_ANALYSIS.md`, `Texniki-SEO-Task-List.md`, `.claude/front-md-*.md`, `google5923d12c0f96d3fb.html`, `.next/`
- [x] T003 Remove dependencies `leaflet`, `react-leaflet`, `@types/leaflet`, `embla-carousel-auto-scroll`, `embla-carousel-react`, `@svgr/webpack`; rename package to `fix-appliance`
- [x] T004 Clean `next.config.ts` (drop Margus redirect, remote image host, svgr rule, dev origins) and `.github/workflows/deploy.yml` placeholders (`fix-appliance` path/pm2 name)
- [x] T005 [P] Copy design assets to `public/images/{brand,brands,appliances,photos,jobs,reviews,blog}` with readable names
- [x] T006 [P] Rewrite `README.md` for Fix Appliance

## Phase 2: Foundational (blocking)

- [x] T007 Design tokens, keyframes and base styles in `src/app/globals.css`
- [x] T008 [P] Types in `src/types/index.ts`
- [x] T009 [P] Constants in `src/constants/index.ts` (contact, hours, routes, `#` placeholders)
- [x] T010 [P] Content files in `src/content/` (services, brands, jobs, reviews, steps, perks, service-area, posts, faq, trust)
- [x] T011 [P] Icons in `src/shared/icons/index.tsx`
- [x] T012 [P] `cn()` in `src/shared/lib/utils.ts`
- [x] T013 UI primitives in `src/shared/ui/` (Button, Badge, Chip, SectionHeader, Container, Section, CheckItem, Stars)
- [x] T014 Root layout `src/app/layout.tsx` with Plus Jakarta Sans, base metadata, `src/app/icon.svg`

**Checkpoint**: build passes with an empty home page.

## Phase 3: US1 — Book a repair or call (P1) 🎯 MVP

- [x] T015 [US1] `TopBar` in `src/shared/components/TopBar.tsx`
- [x] T016 [US1] `SiteHeader` + `ServicesMenu` (CSS mega-menu) + `MobileMenu` (client drawer)
- [x] T017 [US1] `ActionBar` (fixed bottom bar) and `WhatsAppButton` (floating, desktop)
- [x] T018 [US1] Booking: `BookingProvider`, `BookingDialog`, `submitBooking` in `src/shared/components/booking/`
- [x] T019 [US1] `Hero` section in `src/sections/home/Hero.tsx`

**Checkpoint**: header, hero and booking work at 375px and 1280px.

## Phase 4: US2 — Trust and service information (P1)

- [x] T020 [P] [US2] `BrandStrip` (CSS marquee)
- [x] T021 [P] [US2] `Services` + `ServiceCard`
- [x] T022 [P] [US2] `About` (photo + perks)
- [x] T023 [P] [US2] `Process` (4 steps + connector)
- [x] T024 [P] [US2] `RecentJobs` + `JobCard`
- [x] T025 [P] [US2] `Reviews` + `ReviewsCarousel` (client)
- [x] T026 [P] [US2] `ServiceArea` + `ZipCheck` (client)
- [x] T027 [P] [US2] `Guides` + `PostCard`
- [x] T028 [P] [US2] `Faq` + `FaqAccordion` (client)
- [x] T029 [US2] `Reveal` (client) and compose all sections in `src/app/page.tsx`

## Phase 5: US3 — Navigation (P2)

- [x] T030 [US3] `SiteFooter` with quick links, services, contact, legal
- [x] T031 [US3] Verify all nav/menu/footer links target final routes from `ROUTES`

## Phase 6: Polish & verification

- [x] T032 `npm run lint` and `npm run build` with zero errors
- [x] T033 Grep: no "margus" left in `src`, `public`, configs, `package.json`
- [x] T034 Visual check at 375 / 768 / 1280px against design exports; fix deviations
- [x] T035 Agent review: `code-reviewer`, `accessibility-expert`; apply fixes
- [x] T036 Update `BACKLOG.md` and project memory

## Dependencies & Execution Order

- Phase 1 → Phase 2 → Phases 3–5 → Phase 6.
- Within Phase 4 all section tasks are independent ([P]); T029 depends on them.
- US1 (header, booking) must exist before US2 sections are checked, because every section links to `#book`.
