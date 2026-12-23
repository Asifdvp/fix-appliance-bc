# Spec: Reisterstown Town Page (Home Base)

**Status**: Implemented · **Date**: 2026-12-23

## Why

Reisterstown is the business's home base and the city on its Google Business Profile, where it already holds the
local pack #1; the old site ranked #5–9 organically for it. The client asked for its own page (review, 2026-12-23):
"Since it is our home base, I believe it deserves particular attention." The SEO plan schedules it first
("appliance repair reisterstown", KD 12).

## Rule

Spec 020 gives a town a page with 3+ real jobs and 50+ searches a month. Reisterstown has 2 jobs and about 10
searches. The home base is the one exception: the page ties the site to the Business Profile's city, and it is built
only from the two real jobs and facts we hold, like the other town pages. No other town is added under this rule.

## Scope

- `/service-area/reisterstown`, first in `TOWN_PAGES`: lead and sections from the two Reisterstown jobs (Whirlpool
  dryer with a bypassed thermal cutoff, Samsung door ice maker), repair guidance from those jobs, nearby communities
  from the owner's coverage list (Glyndon, Owings Mills, Upperco, Hampstead, Finksburg), booking details.
- Town FAQ: the distance answer for the home base says it is the base instead of "about 0 miles".
- Everything else comes from the town-page template: hero job photo, jobs, Service JSON-LD with `areaServed`,
  sitemap, links from the Service Area page and from the jobs' location.

## Out of scope

The street address in the page copy (the owner may hide it; it stays in `CONTACT` only), travel times and prices.
