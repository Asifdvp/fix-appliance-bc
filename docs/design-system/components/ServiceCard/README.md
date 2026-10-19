# ServiceCard

One appliance per card in a 3-up grid: badge, product cut-out, name, model range, three symptom chips and a booking button.

- Card: `fa-card` (`surface`, `radius-card`, `shadow-card`), 21px padding, 12px stack; hover lifts 3px with `shadow-card-hover` and zooms the image to 1.2×.
- Badge slot is always present; cards without a flag keep an invisible placeholder so images align across the row. Flags: "Most requested" (`brand`), "Same day fix" (`amber`).
- Image: transparent PNG from `assets/Appliances/` (refrigerator, washer, dryer, oven-range, dishwasher, microwave, garbage-disposal, cooktop, ice-maker), 150px tall, `object-fit: contain`.
- Name in style `title`, model range in `body-sm` `ink-500`, then three `fa-chip` symptoms, then a full-width secondary button "Book {Appliance} Repair" pinned to the bottom (`margin-top: auto`).
- Order on the site: Refrigerators, Washers, Dryers, Ovens & Ranges, Dishwashers, Microwaves, Garbage Disposals, Cooktops & Stoves, Ice Makers.
