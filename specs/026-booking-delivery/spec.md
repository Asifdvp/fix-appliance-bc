# Spec: Booking and Feedback Delivery (Telegram) with Photos

**Status**: Implemented · **Date**: 2026-12-23

## Why

The booking dialog showed "Request Received" but sent nothing: every online lead was lost. The feedback form was the
same stub. The owner chose Telegram for delivery (2026-12-23), and the client asked for photo uploads in the
booking form (review, 2026-12-23).

## Requirements

- Booking requests and feedback reach the owner's Telegram chat as one readable message each.
- The booking form takes up to 3 optional photos (camera or gallery), with previews and remove buttons. Photos are
  resized in the browser (longest side 1600 px, JPEG, at most 3 MB each) and arrive as a reply to the request message.
  (Was 5 photos of up to 8 MB; lowered 2026-12-27. The server counts body bytes as they arrive and refuses more than
  10 MB for a booking and 64 KB for feedback.)
- The bot token never reaches the browser or the repository: `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set on
  the host (`.env.example` explains how).
- A lead is never lost silently: without a bot, production answers with an error (the form tells the visitor to
  call) and logs it; development logs the request so the forms can be tried. A photo that cannot be delivered does
  not undo the request; the message already says how many photos were attached.
- The server checks every field again (appliance from the list, name, 10-digit phone, 5-digit ZIP; feedback topic,
  name, contact, message), escapes all values, drops requests that fill the hidden honeypot field, and allows 5
  requests per IP in 10 minutes.
- Privacy policy names photos and Telegram; Contact FAQ answers "Can I send photos of the problem before the visit?".

## Out of scope

Email delivery (added later, spec 034), a CRM, and storing requests on the server.
