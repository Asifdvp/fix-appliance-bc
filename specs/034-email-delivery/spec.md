# Spec: Requests by Email, Optional Street Address

**Status**: Implemented · **Date**: 2027-01-02

## Why

The owner wants every website request in the email inbox as well as in Telegram (spec 026), and an address field in
the booking form that customers may leave empty.

## Requirements

- Booking requests and feedback go to Telegram and to `NOTIFY_EMAIL` at the same time, with the same text. Photos are
  attached to the email.
- One channel failing does not lose the request: the visitor sees "sent" when at least one channel has it, and an
  error only when none does. Each failure is logged.
- The visitor does not wait for the slower channel or for the Telegram photos.
- Without `RESEND_API_KEY` or `NOTIFY_EMAIL` the forms work through Telegram alone, as before.
- Reply in the email goes to the customer when they left an email address.
- Booking form: "Street address (optional)" after the ZIP code; the ZIP code stays required.
- The privacy policy names email delivery and the street address.

## Out of scope

A confirmation email to the customer, a CRM, and storing requests on the server.
