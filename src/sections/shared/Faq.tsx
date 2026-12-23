import { CONTACT } from "@/constants";
import { getPageFaqs } from "@/content/faq-index";
import { JsonLd } from "@/shared/components/JsonLd";
import { ArrowRightIcon } from "@/shared/icons";
import { faqPageJsonLd } from "@/shared/lib/seo";
import { Section, SectionHeader } from "@/shared/ui";
import { FaqAccordion } from "./FaqAccordion";

type FaqProps = {
  /** The route whose FAQ to show (`PAGE_FAQS`); the same questions go into the page's FAQPage JSON-LD. */
  path: string;
  title?: string;
};

export default function Faq({ path, title = "Frequently Asked Questions" }: FaqProps) {
  const items = getPageFaqs(path);
  if (items.length === 0) return null;
  return (
    <Section id="faq" tone="tint" padding="py-12 lg:py-16" aria-labelledby="faq-title" data-reveal>
      <JsonLd data={faqPageJsonLd(items)} />
      <div className="mx-auto flex max-w-220 flex-col gap-5.5 lg:gap-8">
        <SectionHeader id="faq-title" align="center" eyebrow="FAQ" title={title} />
        <FaqAccordion items={items} />
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-ink-600 lg:font-semibold">
          Still have questions?
          <a href={CONTACT.phoneHref} className="inline-flex min-h-11 items-center gap-1.5 font-bold">
            Call {CONTACT.phone}
            <ArrowRightIcon className="hidden size-3.75 lg:block" />
          </a>
        </p>
      </div>
    </Section>
  );
}
