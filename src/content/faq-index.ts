import { ROUTES } from "@/constants";
import { findFaqDuplicates } from "@/shared/lib/faq-check";
import type { FaqItem } from "@/types";
import { ABOUT_FAQS } from "./about";
import { BRAND_PAGE_FAQS } from "./brand-faqs";
import { BRAND_FAQS, CONTACT_FAQS, HOME_FAQS, JOB_FAQS, SERVICE_AREA_FAQS, SERVICES_FAQS } from "./faq";
import { SERVICE_FAQS } from "./service-faqs";
import { TOWN_PAGES, townFaqs } from "./town-pages";
import { REPAIR_COST_FAQS } from "./repair-cost";
import { WARRANTY_FAQS } from "./warranty";

/**
 * Every FAQ on the site, keyed by the route that shows it (spec 024). Pages read their FAQ from here, so this map is
 * exactly what visitors and search engines see, and the check below covers all of it.
 */
export const PAGE_FAQS: Readonly<Record<string, readonly FaqItem[]>> = {
  [ROUTES.home]: HOME_FAQS,
  [ROUTES.services]: SERVICES_FAQS,
  ...Object.fromEntries(Object.entries(SERVICE_FAQS).map(([slug, items]) => [ROUTES.service(slug), items])),
  [ROUTES.brands]: BRAND_FAQS,
  ...Object.fromEntries(Object.entries(BRAND_PAGE_FAQS).map(([slug, items]) => [ROUTES.brand(slug), items])),
  [ROUTES.jobs]: JOB_FAQS,
  [ROUTES.area]: SERVICE_AREA_FAQS,
  ...Object.fromEntries(TOWN_PAGES.map((page) => [ROUTES.town(page.slug), townFaqs(page)])),
  [ROUTES.about]: ABOUT_FAQS,
  [ROUTES.warranty]: WARRANTY_FAQS,
  [ROUTES.cost]: REPAIR_COST_FAQS,
  [ROUTES.contact]: CONTACT_FAQS,
};

// One question, one page: a repeated question or answer fails `next build` (and shows in `next dev`) with the list.
const duplicates = findFaqDuplicates(PAGE_FAQS);
if (duplicates.length > 0) {
  throw new Error(`Duplicate FAQ content (spec 024):\n- ${duplicates.join("\n- ")}`);
}

/** The FAQ shown on one route (empty when the page has none). */
export const getPageFaqs = (path: string): readonly FaqItem[] => PAGE_FAQS[path] ?? [];
