# ServiceCard

One appliance per card in a 3-up grid: product cut-out, name, model range, three symptom chips and a booking button.

- Card: `fa-card` (`surface`, `radius-card`, `shadow-card`), 21px padding, 12px stack; hover lifts 3px with `shadow-card-hover` and zooms the image to 1.2×.
- No badge row (design update 2026-11-05): the image is the first item, so every card in a row starts at the same height.
- Image: transparent PNG from `assets/Appliances/` (refrigerator, washer, dryer, oven-range, dishwasher, garbage-disposal, cooktop, ice-maker), 150px tall, `object-fit: contain`. Ranges and Ovens share `oven-range` until a separate range photo exists.
- Name in style `title`, model range in `body-sm` `ink-500`, then three `fa-chip` symptoms, then a full-width secondary button "Book {Appliance} Repair" pinned to the bottom (`margin-top: auto`).
- Order on the site: Refrigerators & Freezers, Washers, Dryers, Dishwashers, Gas & Electric Ranges, Ovens, Cooktops & Stoves, Garbage Disposals, Ice Makers.
