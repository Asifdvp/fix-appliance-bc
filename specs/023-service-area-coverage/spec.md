# Spec: Service Area Coverage

**Status**: Implemented · **Date**: 2026-12-23 · **Replaces**: the "no new towns" rule of spec 020

## Why

The owner sent the final service area (2026-12-23): 20 main towns, shown on the site and the Google Business
Profile, and a full list of 61 places across Baltimore County, Baltimore City and Carroll, Howard, Harford and Anne
Arundel counties. The site listed only 9 towns, and its meta description named 3 counties.

The Google Business Profile allows 20 service areas; the site has no such limit. Listing every place the owner really
serves lets searchers from those places find a page that names them (Baltimore City alone: ~880 searches a month for
"appliance repair baltimore md", KD 19, SearchAtlas).

## Scope

- `SERVICE_TOWNS` = the owner's 20 main towns, in the owner's order (home section, town cards, map, LocalBusiness
  `areaServed`).
- `/service-area`: a new "Every Community We Cover" section, one card per county plus Baltimore City, 61 places.
  Main towns in bold; towns with their own page link there.
- Baltimore City in `areaServed` (LocalBusiness and the default of `serviceJsonLd`), the area line, hero lead, meta
  description and the shared "Which areas do you serve?" answer (built from `SERVICE_TOWNS`).

## Out of scope

New town pages: a place gets one only with real jobs there (spec 020 rule; Reisterstown gets its own spec). No invented
local facts. No county pages (county-name searches are 10–40 a month).
