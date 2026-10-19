# Feature Specification: Home Page

**Feature Branch**: `001-home-page`
**Created**: 2026-10-16
**Status**: Ready for planning
**Input**: User description: "Build the Fix Appliance home page from the new design (desktop + mobile exports and the design system). Mobile first. Remove everything that belongs to the previous Margus project. SEO, socials, domain and booking delivery are deferred."

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Book a repair or call from any screen (Priority: P1)

A homeowner with a broken appliance lands on the home page (usually on a phone), immediately understands the
company repairs appliances locally and quickly, and starts a booking or a phone call within one tap.

**Why this priority**: Booking visits is the only business goal of the site.

**Independent Test**: Open `/` at 375px and 1280px; the hero, a "Book a Repair" action and the phone number are
visible without scrolling; tapping any "Book" link opens the booking dialog; tapping the phone starts a `tel:` call.

**Acceptance Scenarios**:

1. **Given** a phone-sized viewport, **When** the page loads, **Then** the top bar shows the emergency line and phone, the sticky header shows the logo and menu button, and a fixed bottom bar offers Call, WhatsApp and Book a Repair.
2. **Given** a desktop viewport, **When** the page loads, **Then** the header shows the navigation, phone pill and "Book a Repair" button, and a floating WhatsApp button sits bottom-right.
3. **Given** any element linking to `#book`, **When** it is activated, **Then** the booking dialog opens without navigation, the page behind stops scrolling and focus moves into the dialog.
4. **Given** the open booking dialog, **When** the visitor picks an appliance, fills name, phone and ZIP and submits, **Then** the form is replaced by a "Request Received" confirmation inside the dialog.
5. **Given** the open dialog, **When** Escape, the close button or the backdrop is used, **Then** the dialog closes and focus returns to the element that opened it.

---

### User Story 2 — Trust and service information (Priority: P1)

The visitor scans the page to confirm the company fixes their appliance and brand, works in their town, has real
reviews and completed jobs, and explains its process and warranty.

**Why this priority**: Trust content is what converts a visit into a booking.

**Independent Test**: Scroll the page at 375px and 1280px and compare each section with the design exports.

**Acceptance Scenarios**:

1. **Given** the page, **When** it renders, **Then** sections appear in this order: Hero, Brands, Services, About, Process, Recent Jobs, Reviews, Service Area, Guides, FAQ, Footer.
2. **Given** the Services section, **Then** nine appliance cards appear (1 column on phones, 2 on tablets, 3 on desktop), each with image, name, model range, three symptom chips and a "Book … Repair" button.
3. **Given** the Brands strip, **Then** the logos scroll continuously, pause on hover, and slow down under reduced motion.
4. **Given** the Reviews section on a phone, **Then** the rating summary is followed by a swipeable review carousel with previous/next buttons and dot indicators; on desktop the summary and three reviews sit in one row.
5. **Given** the FAQ, **Then** seven numbered questions are shown, the first is open, only one is open at a time, and each toggle exposes `aria-expanded`.

---

### User Story 3 — Navigate to the rest of the site (Priority: P2)

The visitor uses the header, the services menu, the mobile drawer or the footer to reach other pages.

**Why this priority**: Navigation must be in place, even though inner pages are built in later features.

**Independent Test**: Open the mobile drawer and the desktop Services menu with mouse and keyboard; every link has a destination.

**Acceptance Scenarios**:

1. **Given** a viewport below 1024px, **When** the menu button is pressed, **Then** a drawer lists the main pages, the nine appliance links and Book / Call / WhatsApp actions; the button label switches between "Open menu" and "Close menu".
2. **Given** a desktop viewport, **When** the pointer hovers or keyboard focus enters "Services", **Then** a two-column menu lists the nine appliances plus "View All Services".
3. **Given** links to pages that do not exist yet, **Then** they point at their final routes (`/services`, `/brands`, `/about`, `/jobs`, `/blog`, `/contact`, `/services/<slug>`, `/jobs/<slug>`, `/blog/<slug>`).

### Edge Cases

- Viewports from 320px to 1920px: no horizontal scroll, the hero headline never overflows.
- Tablets with touch (≤1366px, coarse pointer) get the bottom action bar instead of the floating WhatsApp button.
- ZIP check with an empty or non-5-digit value shows an inline message; a valid ZIP opens the booking dialog with the ZIP pre-filled.
- Booking form with missing required fields is not submitted; native validation messages appear.
- Reduced motion: no section reveal, slower marquee, no pulsing dot.
- JavaScript disabled: all content is readable; `#book` links fall back to scrolling to the ZIP/booking card.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The home page MUST render the sections listed in US2-1, using the copy, images and order of the desktop design export.
- **FR-002**: Layouts MUST be mobile first and match the mobile export below 900px, the responsive tablet layer from 900–1023px, and the desktop export at ≥1024px.
- **FR-003**: Every "Book" call to action MUST open a single shared booking dialog (appliance chips, name, phone, email, ZIP, brand, preferred time, problem description, submit, confirmation state).
- **FR-004**: Booking submission MUST be handled locally (confirmation only) until a delivery channel is configured; the submit handler MUST be isolated in one function so Telegram/API delivery can be added later.
- **FR-005**: Phone links MUST use `tel:+14437076173`; WhatsApp links MUST use `https://wa.me/14437076173` and open in a new tab.
- **FR-006**: Social links, domain-dependent URLs and the review "View All" link MUST use `#` placeholders sourced from constants.
- **FR-007**: All business data (services, brands, jobs, reviews, perks, steps, towns, posts, FAQ, contact info) MUST come from `src/content` / `src/constants`.
- **FR-008**: The page MUST have exactly one `h1`; section titles are `h2`; card titles are `h3`.
- **FR-009**: All Margus Appliance code, content, images, constants, dependencies and configuration MUST be removed.
- **FR-010**: Sections MUST fade up 24px on first entering the viewport, except under reduced motion and except content already in view on load.

### Key Entities

- **Service**: slug, name, short name, model range, symptoms (3), CTA label, optional badge (`most-requested` | `same-day`), product image, menu icon.
- **Brand**: name, logo image, logo height.
- **Job**: slug, town, title, symptom, before image, after image.
- **Review**: quote, author, town, avatar image, initials, rating.
- **Step**: label, title, description, tag, tag tone (`blue` | `amber` | `green`), icon.
- **Perk**: title, description, icon.
- **Post**: slug, category, category tone, cover image, read time, date, title, excerpt.
- **FAQ item**: question, answer.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At 375px a visitor can reach a booking action or the phone number with zero scrolling and one tap.
- **SC-002**: Visual comparison at 375px, 768px and 1280px shows no unintended deviation in spacing, type scale or colour from the design exports.
- **SC-003**: Lighthouse mobile scores ≥ 90 for Performance, Accessibility and Best Practices.
- **SC-004**: `npm run lint` and `npm run build` complete with zero errors and zero warnings introduced by this feature.
- **SC-005**: No reference to "Margus" (case-insensitive) remains in `src/`, `public/`, config files or `package.json`.

## Assumptions

- Business facts come from the design: phone (443) 707-6173, email info@fixappliance.com, Reisterstown, MD, hours Mon – Sun 8AM – 8PM, 5.0 rating from 115+ Google reviews.
- Desktop data wins where desktop and mobile exports differ (job photo pairs, review avatars, footer links); the sixth brand logo is GE (a supplied logo exists; Thermador has none).
- The "Watch (1 min)" video does not exist yet: the button scrolls to the About photo, as in the design (`#video`).
- Inner pages, SEO metadata/JSON-LD, analytics, socials, domain and booking delivery are out of scope (see `BACKLOG.md`).
