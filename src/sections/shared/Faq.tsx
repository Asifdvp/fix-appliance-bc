import { CONTACT } from "@/constants";
import { ArrowRightIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";
import type { FaqItem } from "@/types";
import { FaqAccordion } from "./FaqAccordion";

export default function Faq({ items, title = "Frequently Asked Questions" }: { items: FaqItem[]; title?: string }) {
  return (
    <Section id="faq" tone="tint" padding="py-12 lg:py-16" aria-labelledby="faq-title" data-reveal>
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
