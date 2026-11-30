# ServiceCard

One appliance per card in a 3-up grid: product cut-out, name, model range, three symptom chips and a booking button.

- Card: `fa-card` (`surface`, `radius-card`, `shadow-card`), 21px padding, 12px stack; hover lifts 3px with `shadow-card-hover` and zooms the image to 1.2×.
- No badge row (design update 2026-11-05): the image is the first item, so every card in a row starts at the same height.
- Image: transparent PNG from `public/images/appliances/` (refrigerator, washer, dryer, dishwasher, range, oven, cooktop, garbage-disposal, ice-maker), 150px tall, `object-fit: contain`. Ranges show a freestanding range, Ovens a built-in wall oven, Ice Makers the in-refrigerator ice maker assembly (client, 2026-11-08).
- Symptom chips use the client's wording (2026-11-08); the copy lives in `src/content/services.ts`.
- Name in style `title`, model range in `body-sm` `ink-500`, then three `fa-chip` symptoms, then a full-width secondary button "Book {Appliance} Repair" pinned to the bottom (`margin-top: auto`).
- Order on the site: Refrigerators & Freezers, Washers, Dryers, Dishwashers, Gas & Electric Ranges, Ovens, Cooktops & Stoves, Garbage Disposals, Ice Makers.
