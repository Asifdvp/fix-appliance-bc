# Feature Specification: Contact Page

**Feature Branch**: `011-contact-page` | **Created**: 2026-10-23 | **Status**: Implemented

## User Scenarios & Testing

### User Story 1 — Reach the team (P1)
A visitor opens `/contact` and calls, messages on WhatsApp or emails.

### User Story 2 — Leave feedback after a repair (P2)
An existing customer sends a complaint, suggestion or compliment with a star rating.

**Acceptance Scenarios**
1. **Given** `/contact`, **Then** the hero shows Home › Contact, "Contact us", the only `h1` "We’re Here to Listen".
2. **Given** "Talk to Our Team", **Then** phone, WhatsApp and email cards, hours and location cards and the
   emergency strip are shown.
3. **Given** the feedback form, **Then** topic (radio group of three cards), star rating (radio group), name, phone or
   email, date of service, optional invoice number, message and a "contact me" checkbox; required fields are
   validated with visible messages; sending shows a thank-you state with "Send another message".
4. **Given** the page end, **Then** the shared service area (with ZIP check) and a six-question contact FAQ follow.

## Requirements
- **FR-001** The form is a client island with accessible validation; delivery is a stub (`submitFeedback`) until the
  backend exists (BACKLOG).
- **FR-002** `ServiceArea` and `ZipCheck` move to `sections/shared/` (home + contact).

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; home unchanged.
