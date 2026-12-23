# Tasks: Booking and Feedback Delivery

- [x] T001 Telegram client and shared endpoint helpers
- [x] T002 `/api/book` and `/api/feedback` with server-side checks
- [x] T003 Photo picker (resize, preview, remove, live status) in the booking dialog; phone pattern; honeypot
- [x] T004 Feedback form posts to `/api/feedback`
- [x] T005 `.env.example`, Privacy policy, Contact FAQ, BACKLOG
- [x] T006 Tested against a local Telegram mock: 1, 2 and 6 photos, non-image file, bad phone, unknown appliance,
      honeypot, JSON body, rate limit (6th → 429), HTML in a name (escaped), photo failure (request still OK),
      message failure (502), no bot in production (503); booking dialog in the browser at 375 px end to end
