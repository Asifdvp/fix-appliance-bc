# FormField

Inputs, textareas, choice chips and checkboxes used in the booking modal and the contact form (the ZIP-check card was removed on 2026-11-30).

- Label above the control, 13px/700 `ink-700`, 8px gap.
- Input / textarea: no border; `surface-subtle` fill with `shadow-ring`; `radius-field` (14px); 13px × 16px padding; 15/22 text in `ink`; placeholder `ink-500`. Focus: fill `surface`, `shadow-focus` (1.5px `brand` ring + 4px 12% halo).
- Pill input (`fa-input--pill`): white, `radius-pill`, 14px/600 — reserved for single-field forms (none on the site since the ZIP check was removed).
- Choice chips (`fa-choice`): pill toggles on `surface-muted`; selected = `brand` fill, white text, `shadow-cta`. Use `aria-pressed`.
- Checkbox: native 18px with `accent-color: brand`.
- Grids: two columns, 16px gap. Submit is a primary button at 15px with 14px × 26px padding.
