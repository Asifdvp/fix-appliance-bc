# Button

Pill-shaped actions: a brand-blue primary, a grey secondary, and an arrow text link.

- **Primary** (`fa-btn fa-btn--primary`): fill `brand`, white text, `shadow-cta`; hover `brand-hover` and lifts 1px. Use it for the booking action ("Book a Repair", "Check Availability", "Send Message"). One primary per block.
- **Secondary** (`fa-btn fa-btn--secondary`): fill `surface-muted`, text `ink-800`, hover fill `line`. Use for the phone pill, "Watch (1 min)" and the per-card "Book Washer Repair" buttons.
- **Text link** (`fa-link`): `brand-hover` 14px bold with a trailing arrow; for "View All …", "Read Full Guide", "Speak Directly to a Tech".
- Sizes: default 10px × 20px padding, 14px text; `fa-btn--lg` 14px × 28px, 16px text (hero only). `fa-btn--block` fills its card (service cards, footer dispatch, the service-area card on phones).
- Labels are verb-first Title Case and end with the arrow icon (or the phone icon for a call). Phone numbers are written `(443) 707-6173`.
- Consumer provides: label, `href` (`#book` opens the booking modal; `tel:` for calls).
