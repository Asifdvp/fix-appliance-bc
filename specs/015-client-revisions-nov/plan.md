# Implementation Plan: Client Revisions, November

**Spec**: [spec.md](./spec.md) | **Date**: 2026-11-17

| Area | File(s) | Change |
| --- | --- | --- |
| Images | `public/images/appliances/*` | Cut out the white backgrounds of the new photos, trim, 640px PNG; add `range.png`, `oven.png`; delete `oven-range.png` and the unused `microwave.png`; remove `public/images/newImages/` |
| Services | `src/content/services.ts` | New image paths, 27 labels, refrigerator line, alt texts |
| Trust | `src/content/perks.ts`, `src/content/about.ts` | "Licensed & Insured" after "Locally Owned" |
| Fee | `src/constants/index.ts`, `BookingDialog.tsx`, `perks.ts`, `faq.ts`, `legal.ts`, `about.ts` | `FEE_POLICY`; "fully credited" wording |
| Reviews | `src/sections/shared/Reviews.tsx`, `src/content/reviews.ts`, `src/types/index.ts` | Initials only; `avatar` field and `public/images/reviews/` removed |
| Docs | `docs/design-system/assets/Appliances/README.md`, `components/ServiceCard/README.md`, `README.md`, `BACKLOG.md` | New image set and open items |

**Verification**: `npx tsc --noEmit`, `npm run lint`, `npm run build`, Prettier; screenshots of `/`, `/services` and a
service page at 390 and 1440; image cut-outs checked on dark, light-grey and white grounds.
