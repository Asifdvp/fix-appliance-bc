# ProgramCard

Home "giving back" band (design update 2026-11-05): two linked cards for the Support Our Veterans and Customer Loyalty programs, placed after the About split on the `surface-subtle` ground.

- Section: 40px × 32px padding on desktop, 32px × 16px on phones; cards are `flex: 1 1 320px` with a 20px gap (12px on phones), so they sit side by side once both fit and stack otherwise.
- Card: white, `radius-panel` (20px), `shadow-card`, 18px × 20px padding, 16px gap, content centred vertically; the whole card links to the About page. Hover lifts 3px on desktop.
- Icon tile: 44 × 44, `radius-field` (14px), 22px stroke icon. Veterans = shield-star, white on `brand`; Loyalty = heart outline, `brand` on `brand-50`.
- Text (3px stack): eyebrow 12/800, 0.6px tracking, UPPERCASE `brand-ink`; title 16/800, line-height 1.3, `ink`; description 13px, line-height 1.5, `ink-500`.
- Desktop only: "Learn more →" 14/700 `brand-hover` on the right; phones and tablets omit it.
- Copy lives in `src/content/programs.ts`.

## About page layout (`#giving-back`, design update 2026-11-06)

The Home cards link here. On `surface-subtle`, 72px desktop / 48px phone padding, grid 1.5fr / 1fr with a 24px gap (stacked on phones, 16px gap).

- Veterans: `radius-hero`, gradient `ink` → `navy` at 160deg, 44px padding (28px × 22px on phones). 52px `brand` icon tile, `brand-300` eyebrow, `h2` 34/1.2 (26 on phones), `brand-100` paragraphs, white pill "Ask About Veteran Support" (48px), 13px `brand-300` note.
- Loyalty: `radius-hero`, white, `shadow-card`, 40px × 36px padding (26px × 22px on phones). 52px `brand-50` icon tile, `brand-ink` eyebrow, title 22/1.25, `ink-600` paragraph, `surface-muted` pill "Ask About Loyalty Pricing" pinned to the bottom.
- Both buttons call the company phone. Copy lives in `src/content/about.ts`.
