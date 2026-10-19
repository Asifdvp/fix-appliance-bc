# ContactCard

Linked card for one contact channel (phone, WhatsApp, email, address, hours).

- `fa-card` row: 48px `brand-100` icon tile (`radius-field`) with a 22px `brand-hover` icon, then label (13px/600 `ink-500`), value in style `h3`, one-line note in `body-sm`.
- 22px × 24px padding, 16px gap; whole card is the link (`tel:`, `https://wa.me/…`, `mailto:`), so it lifts on hover.
- Non-link facts (address, hours) use the same card in a 2-column grid without the hover.
