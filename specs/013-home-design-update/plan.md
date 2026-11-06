# Implementation Plan: Home Page Design Update

**Spec**: [spec.md](./spec.md) | **Date**: 2026-11-05

## Approach
1. Analyse: screenshot old export, new export and live page (1440 / 768 / 390), hash- and pixel-compare every export
   asset with `public/images`, read the new export markup for exact values; a read-only agent diffed the phone export
   against the phone (base) classes.
2. Separate real design changes (old export → new export) from long-standing phone/desktop export differences.
3. Implement only the real changes with existing components and tokens; keep approved copy.

## Changes
| Area | File(s) | Change |
| --- | --- | --- |
| Service card | `src/sections/shared/ServiceCard.tsx`, `src/types/index.ts` | Remove badge slot, `BADGES` map and `Service.badge` |
| Giving back | `src/sections/home/GivingBack.tsx`, `src/content/programs.ts`, `src/shared/icons/index.tsx`, `src/app/page.tsx` | New band after About; two new stroke icons |
| Recent jobs | `src/sections/shared/JobPhotoCard.tsx`, `src/sections/home/RecentJobs.tsx` | `desktopCta` prop; Home hides the cue from `lg` |
| Footer | `src/shared/components/SiteFooter.tsx`, `src/content/services.ts`, `src/constants/index.ts` | Equal columns, nine services, no socials / How It Works / Built with, plain call button, desktop rule, 26px link pitch; drop `FOOTER_SERVICES`, `SOCIAL_LINKS` |
| A11y fix found in audit | `src/sections/about/AboutStats.tsx` | Stat notes `ink-600` on phones (4.37 → 7:1 on `brand-50`) |
| Docs | `docs/design-system/components/{ServiceCard,SiteFooter,JobCard,ProgramCard}/README.md` | Match the update |

## Verification
`npx tsc --noEmit`, `npm run lint`, `npm run build`; screenshots at 1440 / 768 / 390 (no horizontal overflow);
axe (WCAG 2.2 AA + best practice) on `/`, `/jobs`, `/about` at 1280 and 320.
