# Feature Specification: Service Area Page

**Feature Branch**: `017-service-area-page` | **Created**: 2026-11-30 | **Status**: Implemented

## Context
The designer delivered `fix-appliance/Service Area — desktop (NEW)-html/` (`ServiceArea.dc.html`, with `Header.dc.html` /
`Footer.dc.html` identical to the Home export of 2026-11-30) and `fix-appliance/Service Area — mobile (NEW)-html/`
(`ServiceAreaMobile.dc.html`). The Home section, header and footer already point to this page (`specs/016`).

**Findings**
- Assets: the hero photo is a re-encode of `public/images/photos/hero-technician-washer.jpg`; the other file is the logo.
  No new images.
- Sections, top to bottom:
  1. Photo hero (breadcrumb, eyebrow "Service area", `h1`, lead, four trust items): identical to `PageHero` `size="base"`.
  2. "Communities we serve — Find Appliance Repair Near You": a card per town. Desktop card: 120px band with a brand pin
     and the ZIP code(s), then name + county pill, a one-line note, "Open 7 days · 8 AM – 8 PM" and "Book →". Phone: two
     columns, 76px band with the pin only, name, county pill, ZIP row with an arrow. Each card opens the booking dialog
     (`href="#book"`, label "Book a repair in {town}").
  3. "Available in every town — Services Across Our Service Area": nine links to the service pages; 3 columns on desktop,
     a list on phones.
  4. Blue "Don’t See Your Town?" banner with Book + Call: identical to `CtaBanner`.
  5. "Service Area Questions": numbered accordion: identical to shared `Faq`.
- The export's script contains a ZIP checker that the template never renders; it is not built.
- No map on this page.

## Source of Truth for Facts
| Topic | Export | Site |
| --- | --- | --- |
| Towns | Sample list incl. Randallstown, Lutherville-Timonium, Catonsville | Client's nine towns (brief, 2026-10-30) |
| Coverage line | "Baltimore County and nearby Westminster" | Baltimore, Carroll, Harford, Howard and Anne Arundel counties |
| Warranty | "90-Day Parts & Labor Warranty" | `WARRANTY.title` (90 days to 1 year) |
| Fee | "generally $79, credited" | $79, fully credited toward an approved repair |
| ZIP codes | Given for its sample towns | USPS ZIP codes of the client's towns; no ZIP coverage list exists |

## Acceptance Scenarios
1. **Given** `/service-area`, **Then** it shows hero, town cards, service links, banner and FAQ in that order, with one
   `h1`, section `h2`s and the town names as `h3`.
2. **Given** a town card, **When** it is clicked or activated by keyboard, **Then** the booking dialog opens.
3. **Given** a phone at 320–430px, **Then** town cards sit two per row with no horizontal scroll; from `md` the desktop
   card is used.
4. **Given** the header, footer or Home "View Full Service Area", **Then** they lead here; the header link is marked
   current on this page.
5. **Given** the page source, **Then** it carries a descriptive title and meta description and LocalBusiness JSON-LD
   with every town and county in `areaServed`, and no street address.

## Requirements
- **FR-001** Towns (name, county, ZIP codes, coordinates), page copy and FAQ live in `src/content`.
- **FR-002** Reuse `PageHero`, `CtaBanner`, `Faq`, `SectionHeader`; no new tokens.
- **FR-003** SEO that does not depend on the domain ships now; canonical URL, sitemap, robots and URL fields in
  structured data wait for `SITE_URL` (BACKLOG, SEO).

## Out of Scope
Per-town landing pages (no design; thin pages would risk doorway-page penalties), the ZIP checker, a map on this page.
