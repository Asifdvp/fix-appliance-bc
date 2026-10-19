# SiteHeader

Sticky 80px header: logo, five nav links with a Services mega-menu, phone pill and the primary "Book a Repair" button.

- Ground `rgba(255,255,255,.95)` with `shadow-header`; sits under the TopBar inside one `position: sticky; top: 0; z-index: 40` wrapper.
- Logo: `assets/Logos/fix-appliance-logo.png` at 84 × 56, `object-fit: contain`.
- Nav: style `nav`, `ink-700`; hover and current page turn `brand` with a 2px `brand` underline. Order: Services, About, Recent Jobs, Blog, Contact.
- Mega-menu opens on hover of Services: 520px two-column panel, `radius-panel`, `shadow-menu`; each row = 34px `brand-100` tile (`radius-icon`) with the appliance line icon + name; last row "View All Services" in `brand-hover`.
- Consumer provides: current page (`aria-current="page"` on its link), service list.
