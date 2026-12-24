# ServiceArea

One coverage card (design: Home, 2026-11-30): copy and town list beside a map of the main towns. Used on Home and
Contact.

- Card: `surface`, `radius-mobile-card` + `shadow-ring` on phones, `radius-card` + `shadow-card` from `lg`;
  `overflow: hidden`. From `lg` two columns, 5fr copy / 7fr map; below `lg` the map sits on top.
- Copy: eyebrow, heading in style `h2-sm`, a 14/21 `ink-500` intro, then a 2-column town list (14px, 500 on phones /
  600 desktop, `ink-800`, `success` check) ending with "And nearby areas".
- Actions: primary button + "Call {phone}" link; full-width button on phones, one row from `sm`; from `lg` the row is
  pushed to the bottom above a `surface-muted` rule. The design's "View Full Service Area" returns with the Service
  Area page.
- Town list: each town is a button (or a link, for a town with its own page) that shows it on the map; the selected
  town gets a `brand-50` tint and `brand` text. The hit area is 32px tall without changing the row rhythm.
- Map panel: `brand-50` while loading; 240px phones, 320px tablets, min 460px desktop. Leaflet + OpenStreetMap
  (2026-12-24) with a `brand` dot per town and a larger `brand` pin on the home base; the selected town's marker grows
  with a `brand/25` ring and opens a card (county, distance, jobs, link). "Show all towns" pill bottom-left, zoom
  buttons top-right (not on touch screens, which pinch), OpenStreetMap credit bottom-right. A town card pans clear of
  the chip row and the credit.
- Chip: white pill with a `brand` map-pin icon, 12px/700 (13px from `lg`), `shadow-chip`, 12px (phone) / 20px
  (desktop) from the top-left corner of the map. It links to Google Maps; its hit area is enlarged to 44px.
- Never show a street address: markers are town centres.
