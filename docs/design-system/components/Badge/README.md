# Badge

Small pill labels in four kinds: solid UPPERCASE badges, symptom chips, the warranty pill and soft step tags.

- **Solid badge** (`fa-badge`, style `badge`): white UPPERCASE 12px/800 on `brand`. Card flags ("Most requested"), photo labels ("After"), blog categories. Variants: `--amber` ("Same day fix", Troubleshooting), `--green` (Homeowner Tips), `--ink` (appliance name next to a category), `--scrim` ("Before" on photos, 75% `ink`). `--tag` adds the roomier 4px × 10px padding used on photos.
- Category colours are fixed: Maintenance → `brand`, Troubleshooting → `amber`, Homeowner Tips → `success-bright`.
- White on `amber` and `success-bright` is below 4.5:1 in the source; keep those for existing categories and use `brand` or `ink` for new ones.
- **Chip** (`fa-chip`): `surface-muted` fill, `ink-700` 12px/600, Title Case. Three symptoms per service card.
- **Warranty pill** (`fa-pill-ok`): `success` text and check on `success-soft` with a `success-ring` inset ring. One per section header at most.
- **Step tag** (`fa-tag--blue|amber|green`): 13px/700 on the matching soft fill; only under process steps.
