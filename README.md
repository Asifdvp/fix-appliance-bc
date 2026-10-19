# Fix Appliance

Marketing website for **Fix Appliance**, a locally owned appliance repair company in Baltimore County, MD.
The site has one goal: get the visitor to **Book a Repair** or **call (443) 707-6173**.

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict)
- Tailwind CSS v4 — design tokens live in `src/app/globals.css` (`@theme`), no config file
- Plus Jakarta Sans via `next/font`
- `tailwind-merge` for conflict-free `cn()`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Project layout

```
src/
├── app/                 # routes, root layout, globals.css (tokens), icon.svg
├── constants/           # contact info, routes, placeholders ("#")
├── content/             # typed data: services, brands, jobs, reviews, steps, perks, posts, faq
├── types/
├── sections/home/       # home page sections (server components + small client islands)
└── shared/
    ├── components/      # TopBar, SiteHeader, MobileMenu, ServicesMenu, SiteFooter,
    │                    # QuickActions (bottom bar + WhatsApp), RevealOnScroll, booking/
    ├── ui/              # Button, Badge, Chip, Section, SectionHeader, CheckItem, Stars
    ├── icons/           # TSX line icons
    └── lib/utils.ts     # cn()
public/images/           # design assets (brand, brands, appliances, photos, jobs, reviews, blog)
docs/design-system/      # design tokens + component specs (source of truth for UI)
```

## Workflow

Spec-Driven Development with [Spec Kit](https://github.com/github/spec-kit):
`/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-analyze` → `/speckit-implement`.

- Project principles: `.specify/memory/constitution.md`
- Feature specs: `specs/NNN-feature/` (home page = `specs/001-home-page/`)
- Open items and placeholders: `BACKLOG.md`

## Deployment

`prod` branch → GitHub Actions (`.github/workflows/deploy.yml`) builds the standalone output and restarts the
`fix-appliance` pm2 process on the server.
