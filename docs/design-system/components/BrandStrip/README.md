# BrandStrip

A slow, endless marquee of appliance brand logos under the home hero.

- `surface-subtle` band, 40px × 32px padding; label "We repair all major brands" (13px/800, 0.8px, `ink-500`) left, "View All Brands" link right.
- Logos from `assets/Brands/` at 18–26px tall, 85% opacity, 64px apart; the row is duplicated and scrolls -50% in 28s, pausing on hover; edges fade with a mask. Reduced motion slows it to 90s.
- Logos are the manufacturers' marks: use them unaltered, never recoloured.
