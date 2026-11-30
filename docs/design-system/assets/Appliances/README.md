# Appliances

Transparent product cut-outs, one per service, in `public/images/appliances/`: refrigerator, washer, dryer, dishwasher,
range, oven, cooktop, garbage-disposal, ice-maker. File name = image name in `src/content/services.ts`.

- Format: 640 × 640 transparent PNG, product centred with a 2% margin (garbage-disposal is still the older 320 × 320).
  Next.js serves resized WebP/AVIF, so the source stays sharp at every size.
- Use in ServiceCard at 150px tall with `object-fit: contain`, as the product image on each Service Detail page, on
  brand appliance cards and as the job fallback image. Always on a light ground (`surface`, `surface-subtle`,
  `surface-muted`): the ice maker keeps its soft photo shadow, which would show as a halo on dark grounds.
- Range = freestanding range with cooktop and oven; Oven = built-in wall oven; Ice Maker = the ice maker assembly built
  into a refrigerator, never a freestanding machine (client, 2026-11-08).
- New photos: white-background sources are cut out by flood-filling the white connected to the border, feathering the
  edge and trimming; check the result on dark and light grounds before replacing a file.
