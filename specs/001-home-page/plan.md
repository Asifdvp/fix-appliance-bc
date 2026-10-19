# Implementation Plan: Home Page

**Branch**: `001-home-page` | **Date**: 2026-10-16 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-home-page/spec.md`

## Summary

Replace the inherited Margus Appliance codebase with the Fix Appliance home page. Keep the working toolchain
(Next.js 16, React 19, Tailwind v4, TypeScript, ESLint, CI), delete every Margus file, encode the design system as
Tailwind v4 theme tokens, and rebuild the page mobile first from typed content files, server components and a few
small client islands (menu, FAQ, review carousel, booking dialog, ZIP check, scroll reveal).

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19.2, Next.js 16.2 (App Router, Turbopack)
**Primary Dependencies**: `next`, `react`, `react-dom`, `tailwindcss@4` + `@tailwindcss/postcss`. Removed: `leaflet`,
`react-leaflet`, `@types/leaflet`, `embla-carousel-*`, `@svgr/webpack` (marquee and carousel are CSS + a tiny client
component; icons are TSX components). Added: `tailwind-merge` — justification: shared primitives (Button, Badge,
Section) accept `className` overrides; plain string joining let conflicting utilities (`hidden` vs `inline-flex`)
resolve by stylesheet order, which produced a visible bug (desktop CTA shown on phones). ~7 kB gzip.
**Storage**: N/A (static content in `src/content`)
**Testing**: `npm run lint`, `npm run build`; manual/visual verification at 375 / 768 / 1280px against the exports
**Target Platform**: Modern evergreen browsers, iOS Safari 16+, Android Chrome; Node 20 standalone server
**Project Type**: Web application (single Next.js project)
**Performance Goals**: Lighthouse mobile ≥ 90 (Perf, A11y, Best Practices); LCP image = hero photo with `priority`
**Constraints**: Design tokens only; no horizontal scroll ≥ 320px; WCAG 2.2 AA; reduced-motion support
**Scale/Scope**: 1 route, 11 sections, ~25 components

## Constitution Check

| Principle | How this plan complies |
|---|---|
| I. Design fidelity | Tokens from `docs/design-system/tokens.json` → `@theme` in `globals.css`; copy from desktop export |
| II. Mobile first | Base classes = mobile export; `sm`/`md` tablet layer; `lg` (1024px) desktop export |
| III. Server first | Only Header menu, FAQ, Reviews carousel, Booking dialog, ZIP check, Reveal are client |
| IV. Content in data | `src/content/*.ts` + `src/constants/index.ts`; placeholders (`#`) centralised |
| V. Accessibility | One `h1`, landmarks, dialog focus trap, `aria-expanded`, decorative icons hidden |
| VI. Performance | `next/image` + `sizes`; CSS-only marquee; no carousel library |
| VII. Simplicity | Margus folder conventions kept; six dependencies removed, one justified addition (`tailwind-merge`) |

**Result**: PASS — no violations, Complexity Tracking not required.

## Design Decisions

1. **Breakpoints** — Tailwind defaults. `<640` = mobile export; `sm`/`md` (640–1023) = tablet layer (2-col grids,
   stacked splits, burger menu, bottom bar); `lg` ≥ 1024 = desktop export (nav, mega-menu, floating WhatsApp,
   2-col hero). `xl` only for header gap tuning. Touch tablets up to 1366px keep the bottom bar via a
   `pointer-coarse` custom variant.
2. **Tokens** — colours named as in the design system (`brand`, `brand-hover`, `brand-ink`, `brand-50…300`,
   `ink`, `ink-800…400`, `line`, `surface`, `surface-subtle`, `surface-muted`, `night`, `success*`, `amber*`,
   `star`, `emergency`, `whatsapp*`); radii `card` 24, `hero` 28, `panel` 20, `tile` 16, `field` 14, `icon` 10;
   shadows `card`, `card-hover`, `photo`, `ring`, `menu`, `cta`, `float`, `modal`, `focus`, `header`.
3. **Booking dialog** — `BookingProvider` (client) mounted once in the root layout. It listens for clicks on
   `a[href="#book"]` and `[data-book]` (capture phase, like the design) so server components stay plain links.
   Native `<dialog>` element with `showModal()` for focus trapping, Escape and backdrop; body scroll locked.
   `submitBooking()` is a single async function returning success — the future Telegram/API hook.
4. **Mobile menu** — client `MobileMenu` with a button (`aria-expanded`, `aria-controls`), closes on link click,
   Escape and resize to `lg`.
5. **Services mega-menu** — CSS only (`group-hover` + `group-focus-within`), no JS.
6. **Brand marquee** — CSS keyframe on a duplicated track; pause on hover; 90s under reduced motion.
7. **Reviews** — phone/tablet: horizontal scroll-snap track + prev/next + dots (client, IntersectionObserver for
   the active dot); `lg`: static 4-column grid with the summary tile.
8. **FAQ** — client accordion, single open item, first open by default, `aria-expanded`/`aria-controls`.
9. **ZIP check** — client form; validates 5 digits, then opens the booking dialog with ZIP pre-filled.
10. **Reveal** — client `Reveal` wrapper using IntersectionObserver; sections in view at load are not animated;
    disabled under reduced motion; 8s failsafe like the design.
11. **Icons** — one `src/shared/icons/index.tsx` with typed components (`currentColor`, `aria-hidden`).
12. **Images** — copied from the design exports to `public/images/{brand,appliances,photos,jobs,reviews,blog}`
    with readable names; fixed the shifted brand `alt` mapping found in the desktop export.
13. **Favicon** — `src/app/icon.svg` (blue tile, white "FA") matching the export's placeholder thumbnail.

## Project Structure

### Documentation (this feature)

```text
specs/001-home-page/
├── spec.md
├── plan.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx            # font, metadata basics, TopBar/Header/Footer, BookingProvider, action bar
│   ├── page.tsx              # Home: composes sections
│   ├── globals.css           # Tailwind v4 @theme tokens, keyframes, base styles
│   └── icon.svg
├── constants/index.ts        # SITE_NAME, CONTACT, HOURS, AREA_LINE, ROUTES, SOCIAL_LINKS ("#"), RATING
├── content/                  # services, brands, jobs, reviews, steps, perks, service-area, posts, faq, trust
├── types/index.ts
├── sections/home/            # Hero, BrandStrip, Services, About, Process, RecentJobs, Reviews(+Carousel),
│                             # ServiceArea(+ZipCheck), Guides, Faq(+Accordion)
└── shared/
    ├── components/           # TopBar, SiteHeader, MobileMenu, ServicesMenu, SiteFooter, ActionBar,
    │                         # WhatsAppButton, Reveal, booking/{BookingProvider,BookingDialog,submitBooking}
    ├── ui/                   # Button, Badge, Chip, SectionHeader, Container, Section, CheckItem, Stars
    ├── icons/index.tsx
    └── lib/utils.ts          # cn()
public/images/…               # design assets
docs/design-system/           # design system reference (tokens, component specs)
```

**Structure Decision**: Single Next.js project, Margus folder conventions retained (Constitution VII).

## Agents & Skills Used

| Phase | Agent / skill |
|---|---|
| Tokens, primitives | `tailwind-design-system`, `design-system-patterns`, `design-system-architect` |
| Layout & sections | `frontend-developer`, `nextjs-app-router-patterns`, `responsive-design` |
| Interactions | `interaction-design`, `web-component-design` |
| Verification | `code-reviewer`, `accessibility-expert` (+ `wcag-audit-patterns`), `ui-visual-validator` |
