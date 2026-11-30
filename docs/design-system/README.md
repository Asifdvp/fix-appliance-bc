Fix Appliance is a locally owned appliance repair company in Baltimore County, Maryland. The site sells one thing: a booked repair visit. Every page builds trust (ratings, certifications, real jobs, warranty) and then asks the visitor to **Book a Repair** or call **(443) 707-6173**. Build new pages from the components below and the tokens in `tokens.json`; do not introduce new colours, fonts or radii.

## Content fundamentals

- **Voice:** a straight-talking local business. Short, concrete, confident. "Fast, honest, and affordable appliance repair." "Work starts only with your approval."
- **Never sound bigger than we are** (client, 2026-11): no "our technicians", "our team", "our experts", "specialists" or staff counts. Say "we" / "us", "your local appliance repair company", "real repairs in your community", "trusted by your neighbors", "Contact Us". Image alt text describes the work ("front-load washer being repaired"), not a staff member.
- **Person:** "we" for the company, "you/your" for the homeowner. Neighbourly, never corporate ("treating every customer like a neighbor").
- **Casing:** Title Case for headings, buttons, card titles and chips ("Book Washer Repair", "Not Cooling"). UPPERCASE only through the `eyebrow`, `overline` and `badge` styles. Sentence case for paragraphs.
- **Proof over adjectives:** name the certification (EPA 608 & 609), the number (115+ Google reviews, 12,400+ repairs, since 2011), the town (Reisterstown, Owings Mills, Pikesville, Towson), the warranty (90-day labor, up to 1-year parts). Never invent figures.
- **Fixed claims** reused everywhere: Same-Day Service · Licensed & Insured · EPA 608 & 609 Certified · Locally Owned · 90-Day to 1-Yr Warranty · Factory-Trained Technicians · Upfront Pricing.
- **Formats:** phone `(443) 707-6173`; hours `Mon – Sun: 8AM – 8PM`; dates `Oct 12, 2024`; read time `5 min read`; places `Reisterstown, MD`.
- **No emoji.** Language is US English.

## Visual foundations

**Colour.** White pages (`surface`) with `ink` (deep navy) type; one electric blue, `brand`, carries every action. Neutrals are a cool slate ramp: `ink-800` → `ink-700` (nav, quotes) → `ink-600` (paragraphs) → `ink-500` (meta) → `ink-400` (text on the dark footer only). Alternate section grounds `surface` → `surface-subtle` → `brand-50` to separate bands; the footer and photo heroes are `ink`/`night`.
- `brand` = fills (primary button, solid badges, discs on dark). `brand-hover` = links, icons and button hover. `brand-ink` = eyebrows on light; `brand-300` = eyebrows on dark.
- Soft tints `brand-100` / `brand-50` sit behind icons and in tinted sections.
- Signals: `success` for warranty/coverage, `amber` for "same day"/troubleshooting, `star` for ratings, `emergency` only for the top-bar emergency line, `whatsapp` only for the WhatsApp button. Nothing else uses these hues.
- The logo is red, white and blue (flag lettering); the UI does **not** borrow its red.

**Type.** One family, **Plus Jakarta Sans** (Google Fonts, weights 400–800), on every surface. Headings are 800 with tight negative tracking (`display-xl`, `display-lg`, `h2`, `title`); UI text is 600–700; paragraphs 400. Small UPPERCASE labels carry positive tracking (`eyebrow` 0.6px, `overline` 0.8px, `badge` 0.25–0.5px). The body scale is compact: most copy is 13–14px, leads 16–17px.

**Layout.** Desktop canvas with a 1280px `container`, 32px side gutters, sections padded 56px top/bottom (64px for FAQ). Grids: 3-up cards with 24px gaps; 2-up hero/about with 48px; 4-up for steps and stats. Section header → grid gap 32px. Every new page = TopBar + SiteHeader → PageHero → content sections → SiteFooter, plus the WhatsAppButton and BookingModal.

**Shapes.** Pills for every interactive element and label (`radius-pill`). Cards 24px (`radius-card`), page hero and modal 28px (`radius-hero`), FAQ items and menus 20px, tiles 16px, inputs 14px, icon tiles 10–12px.

**Borders and shadows.** No CSS borders on cards: a 1px `line` ring drawn as an inset box-shadow plus a very soft navy drop (`shadow-card`). Photo cards drop the ring (`shadow-photo`). On hover every card lifts 3px with `shadow-card-hover`. Primary buttons glow blue (`shadow-cta`). Inputs focus with `shadow-focus`.

**Imagery.** Bright, clean, daylight interiors: white kitchens and laundry rooms, stainless appliances, repairs in progress (a person in a blue uniform at work). The one exception is the About band's warm, dark kitchen (`about-kitchen.jpg`), always under a bottom `night` gradient. Product images are transparent cut-outs (`assets/Appliances/`). On photo heroes the subject sits on the right; a left-to-right `night` gradient keeps the text side dark. Before/after job photos are always shown as a pair.

**Motion.** Quick and quiet: 0.18s ease on hover; card lift 3px; product image zoom 1.2× (0.35s, cubic-bezier(.16,1,.3,1)); sections fade up 24px on first scroll into view (0.6s); brand logos scroll in a 28s marquee; the emergency dot pulses. Respect `prefers-reduced-motion`.

**States.** Hover: `brand` text/underline on links and nav, `brand-hover` fill on primary, `line` fill on secondary, lift on cards. Selected choice chip: `brand` fill. Focus: 2px `brand` outline (inputs: `shadow-focus`).

## Iconography

Line icons on a 24px grid, round caps and joins, 1.8–2.6 stroke, drawn in the site's own style (no icon font). They come in `brand-hover` on `brand-100` tiles or discs, white on `brand` discs, and `ink-500` beside meta text. The set lives in `assets/Icons/` (stroke baked in as `#0055d6`); for white or grey icons inline the same path with `stroke="currentColor"`. Appliance icons (`app-*`) pair with the services mega-menu. Stars are solid `star`. No emoji anywhere.

## Images for new pages

- Inner page hero: one wide photo per page (the current designs reuse `hero-technician-washer.jpg` everywhere; replace per page when new photos arrive).
- Service cards and service-detail pages: `public/images/appliances/<appliance>.png` (see `assets/Appliances/README.md`).
- Home "About Fix Appliance" band (AboutSplit): `assets/Photography/about-kitchen.jpg`.
- Recent jobs: `assets/Photography/job-*.jpg` as the "before" half of a before/after pair (pairs listed in JobCard).
- Blog: `assets/Photography/blog-*.jpg`, plus `kitchen-stainless-suite.jpg` and `laundry-washer-dryer.jpg` as general covers.

## Accessibility notes

Text pairs in the source that miss 4.5:1 are kept exact and flagged in their token notes: white on `amber` and `success-bright` badges, `ink-400` overlines on white, `success` 13px pill text. For any new badge or label, use `brand` or `ink` fills and `ink-500` or darker for small text.
