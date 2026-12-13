# Spec: Town Pages

**Status**: Implemented · **Date**: 2026-12-13 · **Master plan**: Stage 4 (towns)

## Why

Searchers add the town to the query ("appliance repair towson"). SearchAtlas (US, monthly): Westminster 140, Towson
110, Owings Mills 50, Parkville 50, Severna Park 50. The owner supplied the town of each of the 27 real jobs
(2026-12-13), so these five towns now have 3–5 real jobs each and can carry a page that is more than a template.

## Rule (from the master plan)

A town gets a page only when it is in the service area, has at least 3 real jobs, and local demand is at least 50
searches a month. The owner confirmed the service area is only the towns already on the site: no new towns.

## Scope

- `/service-area/[town]` for Towson, Westminster, Owings Mills, Parkville, Severna Park.
- Each page: hero with a real job photo from that town and a lead that names the jobs done there; every real job in
  that town; links to all services; links to the other town pages; town FAQ (ZIP codes, fee, same day, warranty).
- Service JSON-LD with the town as `areaServed`; BreadcrumbList via PageHero; in the sitemap.
- Town cards on `/service-area` link to the town page when one exists; job "Location" links to it too.

## Out of scope

Pages for towns below the rule (Reisterstown, Pikesville, Cockeysville, White Marsh): their jobs stay on the
Service Area card anchors until they reach 3 jobs. No invented local facts (landmarks, travel times, prices).
