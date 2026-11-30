# SiteHeader

Sticky header, 84px on phones and 100px from `sm`: logo, seven nav links with a Services mega-menu, phone pill and the primary "Book a Repair" button.

- Ground `rgba(255,255,255,.95)` with `shadow-header`; sits under the TopBar inside one `position: sticky; top: 0; z-index: 40` wrapper.
- Logo: `assets/Logos/fix-appliance-logo.png` at 113 × 76 on phones and 137 × 92 from `sm`, `object-fit: contain`, leaving at least 4px above and below it. If the header height changes, also update `scroll-padding-top` in `globals.css`, the sticky sidebars' `lg:top-*` and the mobile menu's top padding.
- Nav: style `nav`, `ink-700`; hover and current page turn `brand` with a 2px `brand` underline. Order: Services, Brands, Service Area, About, Recent Jobs, Blog, Contact (Service Area added 2026-11-30). From `lg` to `xl` the phone pill is hidden so the links fit; the top bar shows the number there.
- Mega-menu opens on hover of Services: 520px two-column panel, `radius-panel`, `shadow-menu`; each row = 34px `brand-100` tile (`radius-icon`) with the appliance line icon + name; last row "View All Services" in `brand-hover`.
- Consumer provides: current page (`aria-current="page"` on its link), service list.
