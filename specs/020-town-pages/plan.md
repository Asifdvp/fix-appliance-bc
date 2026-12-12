# Plan: Town Pages

- Data: `src/content/town-pages.ts` (`TOWN_PAGES`: slug, town, lead, SEO description); jobs are matched by `town`.
- Route: `src/app/service-area/[town]/page.tsx`, static params from `TOWN_PAGES`, `dynamicParams = false`.
- Sections: `sections/town/TownJobs.tsx`, `sections/town/TownLinks.tsx` (other towns). Service links move from
  `sections/service-area/AreaServices.tsx` to `sections/shared/ServiceLinks.tsx` (two call sites now).
- SEO: `pageMetadata()` (title "Appliance Repair in {Town}, MD"), `serviceJsonLd({ areaServed })`, sitemap.
- Links in: TownGrid card → town page; JobWork Location → town page (else the card anchor).
- No new dependencies; server components only.
