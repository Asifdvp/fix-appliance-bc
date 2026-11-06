# Tasks: Home Page Design Update

**Input**: [spec.md](./spec.md), [plan.md](./plan.md)

## Phase 1: Analysis
- [x] T001 Screenshot new desktop/mobile exports, old exports and the live page (1440 / 768 / 390)
- [x] T002 [P] Hash + pixel-compare all export assets with `public/images` (result: no new images)
- [x] T003 [P] Read new export markup (Home, Header, Footer) for exact values
- [x] T004 [P] Agent diff of the phone export vs base classes; classify old→new changes vs existing differences

## Phase 2: Implementation
- [x] T005 [US1] Remove the badge slot from `ServiceCard` and the `badge` field from `Service`
- [x] T006 [US2] `programs.ts` content + `ShieldStarIcon`, `HeartOutlineIcon`
- [x] T007 [US2] `GivingBack` section (320px-basis cards, desktop "Learn more →") after About in `app/page.tsx`
- [x] T008 [US3] `JobPhotoCard` `desktopCta` prop; Home Recent Jobs passes `false`
- [x] T009 [US4] Footer: equal columns, nine services, no socials / How It Works / Built with, plain call button,
      desktop rule + "·", 26px link pitch; remove `FOOTER_SERVICES`, `SOCIAL_LINKS`
- [x] T010 Design-system READMEs (ServiceCard, SiteFooter, JobCard, new ProgramCard)

## Phase 3: Verification
- [x] T011 `npx tsc --noEmit`, `npm run lint`, `npm run build`
- [x] T012 Screenshots at 1440 / 768 / 390, no horizontal overflow
- [x] T013 axe on `/`, `/jobs`, `/about`; fix About stat-note contrast (4.37:1 → `ink-600`)

## Open (client decision)
- [ ] T014 Header: keep or drop the Services dropdown (new header export draws "Services" without a chevron)
- [ ] T015 Mobile logo and card images: the update keeps the old sizes, client asked for larger ones
- [ ] T016 WhatsApp button: white on `#25d366` is 1.98:1 (design colour, WCAG 1.4.3 fail)
