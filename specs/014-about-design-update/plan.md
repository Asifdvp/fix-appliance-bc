# Implementation Plan: About Page Design Update

**Spec**: [spec.md](./spec.md) | **Date**: 2026-11-06

| Area | File(s) | Change |
| --- | --- | --- |
| Content | `src/content/about.ts` | New hero, stats, story, `OWNER`, values, warranty terms, commitments, programs, FAQ |
| Order | `src/app/about/page.tsx` | New section order; `Reviews variant="compact"` |
| Story | `src/sections/about/Story.tsx` | Owner card or company photo; optional gallery; timeline removed |
| Values | `src/sections/about/Values.tsx` | New dark band; replaces `Mission.tsx` and `Comparison.tsx` |
| Certification | `src/sections/about/Certifications.tsx` | Qualifications heading, one card |
| Warranty | `src/sections/about/Warranty.tsx` | Stacked terms, six-item What You Can Expect |
| Programs | `src/sections/about/Programs.tsx`, `src/content/programs.ts` | New `#giving-back`; Home cards link to it |
| Stats | `src/sections/about/AboutStats.tsx` | 40px values, new padding |
| Reviews | `src/sections/shared/Reviews.tsx` | `compact` variant |
| Token | `src/app/globals.css`, `docs/design-system/tokens.json` | `navy` |
| Docs | `docs/design-system/components/ProgramCard/README.md` | About layout |

**Verification**: `npx tsc --noEmit`, `npm run lint`, `npm run build`; screenshots at 1440 / 768 / 390; axe on `/about`
at 1280 and 320.
