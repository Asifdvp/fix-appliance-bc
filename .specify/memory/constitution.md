<!--
Sync Impact Report
- 1.1.1 (2026-12-12): Technology Constraints — SEO metadata and JSON-LD are no longer deferred (spec 019).
- 1.1.0 (2026-10-20): Principle VII — added `sections/shared/` for blocks reused across pages.
- Version change: template → 1.0.0
- Added principles: I–VII (all new)
- Added sections: Technology Constraints, Development Workflow
- Templates requiring updates: none (plan/spec/tasks templates are generic and compatible)
- Deferred TODOs: production domain (SITE_URL), social links, booking delivery channel — tracked in BACKLOG.md
-->

# Fix Appliance Constitution

Fix Appliance is the marketing website of a locally owned appliance repair company in Baltimore County, MD.
The site sells one thing: a booked repair visit. Every page builds trust and then asks the visitor to
**Book a Repair** or **call**.

## Core Principles

### I. Design System Fidelity (NON-NEGOTIABLE)

- The design source of truth is `docs/design-system/` (tokens, component specs, brand voice) together with the
  desktop and mobile HTML exports. Desktop content is the data source; mobile layouts follow it.
- Only the tokens defined in `src/app/globals.css` (`@theme`) may be used: no new colours, fonts, radii or shadows.
  Raw hex/rgb values in components are forbidden; add a token first if one is truly missing.
- One font family: Plus Jakarta Sans (400–800) via `next/font`.
- Copy follows the brand voice: US English, Title Case headings/buttons, no emoji, no invented figures.

### II. Mobile-First, One Responsive Codebase

- Base styles target a 360px phone; larger layouts are layered with `sm:` / `md:` / `lg:` / `xl:` variants.
- One URL per page — no separate mobile routes and no user-agent or width redirects.
- No horizontal page scroll at any width ≥ 320px. Touch targets are at least 44×44px.
- A fixed Call / WhatsApp / Book action bar is visible below `lg`; the floating WhatsApp button is shown from `lg` up.

### III. Server Components by Default

- Every component is a React Server Component unless it needs state, effects, event handlers or browser APIs.
- Client components are leaf-level and small (`"use client"` islands): menu toggle, FAQ accordion, review carousel,
  booking modal, scroll reveal. No client-side data fetching for static content.
- No new runtime dependency without a written justification in the feature plan.

### IV. Content Lives in Data Files

- All business data and copy lists live in `src/content/*.ts` or `src/constants/index.ts`, typed by `src/types`.
- Components never hardcode phone numbers, addresses, service lists, reviews or prices.
- Placeholders for unknown values (social links, domain, booking endpoint) are centralised constants set to `"#"`
  or a clearly named default, and listed in `BACKLOG.md`.

### V. Accessible by Construction (WCAG 2.2 AA)

- Semantic landmarks (`header`, `nav`, `main`, `section` with headings, `footer`); exactly one `h1` per page.
- Every image has meaningful `alt` text, or `alt=""` when decorative. Icons are `aria-hidden`.
- Interactive widgets use native elements and correct ARIA (`aria-expanded`, `aria-controls`, `aria-pressed`,
  `role="dialog"` + `aria-modal`), are keyboard operable, show a visible focus ring and trap focus where modal.
- `prefers-reduced-motion` disables marquee speed-ups, reveal animations and pulses.

### VI. Performance Budget

- Images use `next/image` with explicit `sizes`; only the hero image is `priority`.
- Target Lighthouse (mobile) ≥ 90 for Performance, Accessibility, Best Practices.
- Animations use CSS transforms/opacity only; no layout-thrashing scroll handlers.

### VII. Simplicity & Consistency

- Folder conventions: `app/` (routes), `sections/<page>/` (page sections), `shared/ui` (primitives),
  `shared/components` (site chrome), `shared/icons`, `shared/lib`, `content/`, `constants/`, `types/`.
- Page sections never import from another page's sections — only from `sections/shared/` (blocks reused on several
  pages, e.g. Reviews, FAQ), `shared/`, `content/`, `constants/`.
- Named exports for shared components; default exports for routes. `cn()` for conditional classes.
- Prefer composition over configuration; no abstraction until it has two real call sites.

## Technology Constraints

- Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4 (`@theme` in `globals.css`, no config file).
- Node 20 runtime, `output: "standalone"` deployment.
- Quality gates for every change: `npm run lint` and `npm run build` pass with zero errors.
- Every page builds its metadata with `pageMetadata()` (`src/shared/lib/seo.ts`): self-referencing canonical, Open
  Graph and a title of at most 60 characters. Structured data goes through the JSON-LD helpers in the same file, and
  every page keeps one `h1`, a descriptive `<title>` and image `alt` text.

## Development Workflow

- Spec-Driven Development with Spec Kit: `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` →
  `/speckit-analyze` → `/speckit-implement`. Specs live in `specs/NNN-feature/`.
- Each page is one feature. Home page first, then inner pages.
- After implementation, review with the project agents (`code-reviewer`, `accessibility-expert`,
  `ui-visual-validator`) and verify visually at 375px, 768px and 1280px against the design exports.

## Governance

This constitution supersedes ad-hoc preferences. Amendments require updating this file, bumping the version
(MAJOR: principle removed/redefined; MINOR: principle or section added; PATCH: wording) and noting the change in
the Sync Impact Report. Every plan must pass the Constitution Check before implementation.

**Version**: 1.1.1 | **Ratified**: 2026-10-16 | **Last Amended**: 2026-12-12
