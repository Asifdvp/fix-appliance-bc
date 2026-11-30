# Feature Specification: Client Revisions, November

**Feature Branch**: `015-client-revisions-nov` | **Created**: 2026-11-17 | **Status**: Developer part implemented

## Context
The client sent seven numbered requests and a list of service card labels (WhatsApp, 2026-11-08), then new appliance
photos (`public/images/newImages/`, 2026-11-14). The requests are split by owner: copy, data and integrations are ours;
new visual elements and photo retouching go to the designer.

## Scope (developer)
| # | Request | Change |
| --- | --- | --- |
| 1 | "Licensed & Insured" in the Home hero, right after "Locally Owned" (mandatory) | `TRUST_POINTS`; also in the About hero trust list |
| 3 | No stock photos as reviewer avatars | Initials in both `Reviews` variants; stock photos deleted |
| 6 | "$79 Service Call Fee — Fully Credited Toward Your Repair When Approved" | `FEE_POLICY` in the booking dialog; Home perk; "fully credited" in FAQ, legal and About copy |
| 7 | Ranges and Ovens use different images; Ice Makers show the in-refrigerator assembly | New cut-outs `range.png`, `oven.png`, `ice-maker.png` |
| — | New photos for refrigerator, washer, dryer, dishwasher, cooktop | Cut out, trimmed, 640px PNG, old files replaced |
| — | 27 card labels and the refrigerator line "Residential Refrigerator & Freezer Diagnostics and Repair" | `SERVICES[].symptoms`, `SERVICES[0].models` |
| — | No "Our Technicians", "Our Team" or similar corporate wording anywhere (follow-up, 2026-11-30) | Site-wide copy: "Contact Us", "We Read Every Message", "Real repairs in your community", byline "Your local appliance repair company", "Repaired by", "Repair tip"; image alt texts describe the work; rule added to the design-system voice |

## Out of Scope
- Designer: mobile service card image size (#2), online booking discount promo (#6), map section look (#4), Recent Jobs
  photo layout and retouching (#5), review card look beyond initials.
- Client material: real Google reviews and Business Profile link (#3), map location / service area (#4), job photos (#5),
  a garbage disposal photo matching the new set.

## Acceptance Scenarios
1. **Given** `/` on a phone, **Then** the hero list reads Locally Owned, Licensed & Insured, EPA 608 Certified, Upfront
   Quotes, Same-Day Appointments.
2. **Given** `/services`, **Then** each card shows the client's three labels, and Ranges and Ovens show different images.
3. **Given** any light card ground, **Then** appliance images show no white box around the product.
4. **Given** the booking dialog, **Then** the fee line reads the client's wording.
5. **Given** any page with reviews, **Then** no reviewer photo is loaded.

## Requirements
- **FR-001** Copy stays in `src/content` and `src/constants`.
- **FR-002** Appliance images are transparent, square, centred and no larger than needed (640px source).
- **FR-003** Original photos are not committed; only the processed cut-outs.
