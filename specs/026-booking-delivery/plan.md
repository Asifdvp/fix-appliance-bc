# Plan: Booking and Feedback Delivery

- Routes: `src/app/api/book/route.ts` (multipart: fields + `photos`), `src/app/api/feedback/route.ts`.
- Server helpers: `shared/lib/telegram.ts` (sendMessage, sendPhotos: sendPhoto for one, sendMediaGroup for 2–5,
  `telegramMessage()` with HTML escaping) and `shared/lib/formEndpoint.ts` (ok/fail responses, `textField`,
  honeypot, in-memory rate limit, `deliver()`).
- Client: `shared/lib/postForm.ts`, `shared/lib/resizeImage.ts`, `shared/components/Honeypot.tsx`,
  `booking/PhotoPicker.tsx`; `submitBooking()` adds appliance, page and photos to the form's FormData. The feedback
  form posts its own FormData; `submitFeedback.ts` is gone.
- Shared values: `FORM_ENDPOINTS`, `HONEYPOT_FIELD`, `BOOKING_PHOTOS` (constants); `BOOKING_APPLIANCES`,
  `BOOKING_TIMES` moved from the dialog to `content/booking.ts` so the server checks the same lists.
- No new dependencies (native fetch, FormData, createImageBitmap, canvas).
