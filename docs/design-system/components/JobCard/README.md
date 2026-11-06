# JobCard

Proof-of-work card: a before/after photo pair over the location, problem and short symptom.

- Card: `surface`, `radius-card`, `shadow-photo` (no ring), overflow hidden; hover lift.
- Media: two photos side by side, each 230px tall, `object-fit: cover`, split by a 2px white rule. "Before" badge bottom-left (`--scrim`), "After" badge bottom-right (`brand`).
- Body (20px padding, 14px gap): location with pin icon in style `meta`, title in `title-sm` (21px leading, -0.2px), symptom 13/17 `ink-600`.
- Photos: use real job photos from `assets/Photography/` named `job-*`. Current pairs: fridge = `job-tech-fridge-coils` → `blog-fridge-organized`; washer = `job-washer-laundry` → `job-tech-washer-checklist`; dishwasher = `job-dishwasher-removed` → `blog-dishwasher-loaded`.
- Grid: 3 columns on the home page (`brand-50` section), 3 or 4 on Recent Jobs.
- "View Job Details" cue: shown on phones and tablets and on the Recent Jobs page; the home page drops it on desktop (design update 2026-11-05). The whole card stays a link.
