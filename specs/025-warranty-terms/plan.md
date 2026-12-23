# Plan: Warranty and Service Terms

- `src/constants/index.ts`: extend `WARRANTY` and `PARTS`, add `FEE_TERMS`. Exclusions are noun phrases so the same
  strings work as Terms clauses and inside an FAQ sentence.
- `src/shared/lib/utils.ts`: `joinList(items, "or")` for "does not cover A, B or C".
- `src/content/legal.ts`: `asClauses()` ends each list clause with ";" and the last with "." (the Privacy lists' style);
  each document keeps its own "updated" date.
- `src/content/about.ts`, `src/content/faq.ts`, `src/content/service-faqs.ts`: read the constants.
- No new components or dependencies.
