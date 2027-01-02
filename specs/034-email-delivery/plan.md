# Plan: Requests by Email, Optional Street Address

- `FormNotice` (types): title, subject, replyTo and rows. Routes build it; `telegramMessage()` and `plainText()` format it.
- `shared/lib/email.ts`: Resend's HTTP API with native fetch. No new dependency (constitution III). Gmail SMTP was
  rejected: it needs an account password on the server and a mail package.
- `deliver()` starts both channels, answers on the first success (`Promise.any`) and finishes the rest in `after()`.
- `EMAIL_FROM` (constants) is on `fixappliancebc.com`, which must be verified in Resend.
- Secrets reach the server through `deploy.yml`; `.env.local` is readable by its owner only.

**Constitution Check**: pass (tokens only, existing field styles, labelled input, data in constants).
