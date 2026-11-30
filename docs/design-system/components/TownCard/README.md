# TownCard

One community on the Service Area page ("Communities we serve"). The whole card is a link that opens the booking
dialog (`href="#book"`, accessible name "Book a repair in {town}"); the town name is an `h3`.

- Grid: two columns, 12px gap on phones; from `md` `repeat(auto-fill, minmax(260px, 1fr))`, 24px gap.
- Card: `surface`, `shadow-card`, `radius-mobile-card` (phones) / `radius-card` (`md` up), `overflow: hidden`. Desktop
  hover lifts 3px with `shadow-card-hover`; the arrow nudges right.
- Band: `surface-subtle` with a `surface-muted` bottom rule; 76px high with a 34px `brand` pin disc on phones; 120px with a
  44px disc (`shadow-cta`) and "ZIP 21136" (13px/700 `ink-600`) from `md`.
- Body: name 15/19 (phones) or 18/24 (`md`) extrabold; county pill `surface-muted`, `ink-600`, 10px (phones) / 12px bold.
  Phones end with "ZIP …" (11px/600) and an arrow; from `md` a 13/19 `ink-500` note, then "Open 7 days · 8 AM – 8 PM"
  and "Book →" in `brand-hover`.
- Data: `SERVICE_TOWNS` (name, county, USPS ZIP codes) and `townNote()` in `src/content/service-area.ts`.
