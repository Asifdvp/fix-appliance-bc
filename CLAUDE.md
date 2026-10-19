# Fix Appliance — notes for Claude

- Read `.specify/memory/constitution.md` before any change; it is binding (design-token-only styling, mobile first,
  server components by default, content in `src/content`, WCAG 2.2 AA).
- UI source of truth: `docs/design-system/` (tokens.json, component READMEs). The original HTML exports are in
  `fix-appliance/` (desktop) and `fix-appliance/mobil/` (mobile); desktop content wins when they differ.
- New pages follow Spec Kit: create `specs/NNN-<page>/` with spec → plan → tasks, then implement.
- Breakpoints: base = phone (mobile export), `sm`/`md` = tablet layer, `lg` (1024px) = desktop export.
  `touch-tablet:` custom variant keeps the bottom action bar on touch tablets up to 1366px.
- Any `<a href="#book">` or `[data-book="<Appliance>"]` opens the shared booking dialog (`BookingProvider`).
- Use canonical Tailwind classes (`size-3.75`, not `size-[15px]`); font sizes/tracking may stay arbitrary.
- Quality gate: `npx tsc --noEmit`, `npm run lint`, `npm run build` must pass.
- `agents/`, `spec-kit/`, `fix-appliance/` are reference material (ignored by git, lint and tsc).
- Placeholders (`#` links, `SITE_URL`, booking delivery) are tracked in `BACKLOG.md` — remind the user about them.
