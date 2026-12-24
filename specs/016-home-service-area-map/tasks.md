# Tasks: Home Service Area with Google Map

**Input**: [spec.md](./spec.md), [plan.md](./plan.md)

- [x] T001 Line-diff the new desktop, mobile, header and footer exports against `fix-appliance/home/`
- [x] T002 Resolve export copy against client facts (spec table)
- [x] T003 Town coordinates (OpenStreetMap) and content in `service-area.ts`
- [x] T004 `ServiceAreaMap` client island with lazy loading; keyless embed fallback
- [x] T005 Rebuild `ServiceArea` card for phone, tablet and desktop; remove `ZipCheck`
- [x] T006 "Service Area" nav item, `ROUTES.area`, header fit at `lg`
- [x] T007 `shadow-chip` token, `.env.example`, docs, BACKLOG
- [x] T008 Quality gate, screenshots, keyed path check, review agents

## Open
- [ ] T009 Maps JavaScript API key + Map ID in the deploy environment (user)
- [ ] T010 Google Business Profile link → `GOOGLE_PROFILE_HREF`; confirm whether the profile shows an address (client)
- [x] ~~T009~~ No longer needed: the map moved to Leaflet + OpenStreetMap (2026-12-24)
- [x] T012 Leaflet map with town selection, fly-to and town cards; Google map, embed and keys removed (2026-12-24)
- [x] T011 Service Area page export → `/service-area`, then restore "View Full Service Area" and point `ROUTES.area` at it (`specs/017`)
