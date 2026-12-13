# Spec: Long-Form Service Pages

**Status**: Implemented · **Date**: 2026-12-13

Service pages carried ~400 words of design copy and no keyword plan. A per-page keyword map was built from
SearchAtlas (Baltimore County location): 73 keywords across the 9 service pages, each keyword on one page only.

- `src/content/service-guides.ts`: 4-6 long-form blocks per service (near you, type-specific repairs, brand notes
  with real jobs, repair or replace, checks) and two search-led FAQs. Rendered by `sections/shared/GuideSections`.
- Pages are ~830-1050 words; every mapped keyword appears in the title, a heading or the body, with no stuffing
  (highest: "oven repair" ~2% of words, mostly inside longer phrases like "gas oven repair").
- Unsupported design claims removed ("we carry common parts", "single visit").
- Check: `keyword_check.py` (audit folder) reports per-page coverage and word count.
