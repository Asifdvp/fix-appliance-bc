# Plan: One Question, One Page (FAQ)

- Content: `faq.ts` (Home, Services, Brands, Jobs, Service Area, Contact), `about.ts` (About), new `service-faqs.ts`
  (one list per service; replaces `ServiceDetail.faqs` and `SERVICE_FAQS` in `service-guides.ts`), `town-pages.ts`
  (`townFaqs(page)` from ZIPs, distance and jobs, plus optional `TownPage.faqs`).
- Registry: `content/faq-index.ts` → `PAGE_FAQS` (route → items) and `getPageFaqs(path)`; it runs the check below
  when it loads, so `next build` and `next dev` fail with the list of problems.
- Check: `shared/lib/faq-check.ts` → `findFaqDuplicates()` (keyword fingerprint, so word order does not hide a
  repeat; Jaccard ≥ 0.5 within one page).
- Section: `Faq` takes `path` instead of `items`, reads `getPageFaqs`, renders `faqPageJsonLd()` (seo.ts) and nothing
  when a page has no questions.
- No new dependencies.
