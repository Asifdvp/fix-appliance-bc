# BookingModal

The "Book a Repair" dialog that every `#book` link opens, on every page.

- Scrim `night` at 62% with a 4px backdrop blur; dialog max 1040px, `radius-hero`, `shadow-modal`, two columns 0.78fr / 1.22fr.
- Left (night panel): technician photo at 28% opacity under a `night` gradient; logo, `brand-300` eyebrow, 30/36 title in white, three dark CheckList items, rating line, and a translucent call card (`radius-panel`) with a `brand` phone tile.
- Right: close button (40px `surface-muted` disc), "Request an Appointment" in `h2-article`, appliance choice chips, a 2-column field grid (name, phone, email, ZIP, brand, preferred time), message, and the primary submit.
- After submit, replace the form with a confirmation in the same panel; never navigate away.
