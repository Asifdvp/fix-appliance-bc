# Spec: Keyword-Led Titles and Headings

**Status**: Implemented · **Date**: 2026-12-23

## Why

The SEO plan ("Açar söz strategiyası", 2026-12-23) gives every page one primary keyword, chosen by Baltimore County
search volume and keyword difficulty (KD). Several pages did not carry it in the title or H1:

- 4 pages change their primary keyword to an easier one: Oven ("oven repair", KD 8), Ice Maker ("refrigerator ice
  maker repair", KD 20), Whirlpool ("whirlpool refrigerator repair", KD 27) and Samsung ("samsung refrigerator ice
  maker repair", KD 6).
- 10 brand pages target a brand + appliance keyword ("maytag washer repair", "bosch dishwasher repair") but their
  title and H1 said only "{Brand} Repair".
- "Stove" was in both the range and the cooktop titles, so the two pages competed for it (audit P1). The plan gives
  "gas stove repair" to the range page and "gas cooktop repair" to the cooktop page.

## Rules

- Title = the primary keyword as people type it, then "in Baltimore County"; the " | Fix Appliance" suffix is added
  only while the title stays within 60 characters (`pageMetadata`).
- H1 = the same keyword widened to the page's whole scope, so support keywords (KD ≤ 40) are covered without
  repeating the title word for word: "Maytag Washer & Appliance Repair in Baltimore County".
- Brand pages: `BrandProfile.focus` names the appliance of the primary keyword; `brandTitle` and `brandHeading` build
  title and H1 from it. `headline` replaces both for brands the pattern does not fit (Sub-Zero & Wolf, InSinkErator).
  Brands whose plan keyword is "{brand} appliance repair" have no focus.
- Service pages: `SERVICE_SEO[slug].heading` replaces the default H1 "{name} Repair in Baltimore County" where the
  keyword needs other words (range, cooktop, ice maker).
- Range = "Stove & Range" (gas and electric stoves); Cooktop = "Cooktop" (gas, electric and induction). Menus,
  booking labels and schema follow from `SERVICES`.
- Hard keywords (KD > 40) are not targeted in titles or H1s.
- Meta descriptions open with the primary keyword where it reads naturally and stay within 110–158 characters.

## Out of scope

New support-keyword H2 sections and body copy (A-8 content work), town pages (A-7, A-8) and the home page, whose
keyword is already in its title and H1.

## Follow-up (pre-deploy audit, 2026-12-27)

- Brand pages: the problem cards were switched to cards from real jobs on 2026-12-24, which left several pages talking
  about other appliances than the one in their title (LG title "Dryer", cards washer / fridge / dishwasher). Each brand
  with a `focus` now has a card for that appliance first, written for the brand (Whirlpool, Samsung, LG, KitchenAid,
  Maytag, Frigidaire and Kenmore), and that card links to the service page (`issues[].service`). Bosch and GE already
  opened with their focus appliance and only got the link. Titles and H1s are unchanged.
- Service pages: the "Brands we repair" chips list only brands with their own page, so a line under them says every
  other major brand except Miele is repaired too.
- Answer-first leads: the nine service pages (`SERVICE_SEO.lead`), /services and /about open with who repairs what,
  where, one real job and the fee. Each lead is written for its own page; a shared template would have put the same
  block at the top of eleven pages. The fee sentence that repeated in the first guide block of all nine service pages
  was removed, since the lead now states it.
- Blog posts: the visible breadcrumb ends with the post title, as the BreadcrumbList does (it used to end with the
  category). Article schema names the author and publisher and gives the publisher logo instead of an @id alone.
- Brand pages without a job of their own no longer borrow four job cards from other brands (the same cards appeared on
  seven pages); the jobs section shows only the brand's own jobs. Amana, Thermador, Bosch and InSinkErator gained
  brand-only copy instead (model-number prefixes, E15, the Star burner, Badger and Evolution lines).
- Fact fixes from the same audit: on Whirlpool-built electric dryers the thermal fuse cuts the motor (the dryer will
  not start); no heat points to the element, thermal cutoff or cycling thermostat. Samsung's fresh food section has its
  own evaporator. Job notes 13 and 26 now state only what their photos show.
