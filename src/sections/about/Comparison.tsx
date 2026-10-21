import { COMPARISON } from "@/content/about";
import { CloseIcon } from "@/shared/icons";
import { CheckDisc, Section, SectionHeader } from "@/shared/ui";

function CrossDisc({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-400 lg:bg-line lg:text-ink-500 ${className ?? ""}`}
    >
      <CloseIcon className="size-2.5" strokeWidth={3} />
    </span>
  );
}

/** "What Sets Us Apart": a real table on desktop, topic-labelled rows on phones and tablets. */
export default function Comparison() {
  return (
    <Section
      id="why"
      tone="subtle"
      aria-labelledby="why-title"
      padding="py-12 lg:py-16"
      containerClassName="flex max-w-270 flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="why-title"
        align="center"
        eyebrow="Why choose us"
        title="What Sets Us Apart"
        description="How we compare with a typical repair service."
        descriptionClassName="leading-5.5 lg:leading-5.5 lg:text-ink-600"
      />

      {/* Phones & tablets */}
      <div className="overflow-hidden rounded-mobile-card bg-surface shadow-card lg:hidden">
        <div aria-hidden="true" className="grid grid-cols-2 bg-surface-muted">
          <span className="bg-brand px-3.5 py-3 text-xs font-extrabold tracking-[0.6px] text-white uppercase">
            Fix Appliance
          </span>
          <span className="px-3.5 py-3 text-xs font-extrabold tracking-[0.6px] text-ink-600 uppercase">
            Typical service
          </span>
        </div>
        <ul>
          {COMPARISON.map(({ topic, us, them }) => (
            <li key={topic} className="border-t border-line">
              <p className="px-3.5 pt-2.5 text-[11px] font-extrabold tracking-[0.6px] text-ink-500 uppercase">
                {topic}
              </p>
              <div className="grid grid-cols-2">
                <p className="flex items-start gap-2 px-3.5 pt-1.5 pb-3 text-[13px] leading-4.5 font-bold text-ink">
                  <CheckDisc className="size-4.5" />
                  <span>
                    <span className="sr-only">Fix Appliance: </span>
                    {us}
                  </span>
                </p>
                <p className="flex items-start gap-2 px-3.5 pt-1.5 pb-3 text-[13px] leading-4.5 text-ink-500">
                  <CrossDisc className="size-4.5" />
                  <span>
                    <span className="sr-only">Typical service: </span>
                    {them}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-card bg-surface shadow-card lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Fix Appliance compared with a typical repair service</caption>
          <colgroup>
            <col className="w-[54.5%]" />
            <col />
          </colgroup>
          <thead className="bg-ink">
            <tr>
              <th scope="col" className="px-7 py-4.5 text-sm font-extrabold tracking-[0.4px] text-white uppercase">
                Fix Appliance
              </th>
              <th scope="col" className="px-7 py-4.5 text-sm font-extrabold tracking-[0.4px] text-ink-400 uppercase">
                Typical repair service
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map(({ topic, us, them }) => (
              <tr key={topic} className="not-first:border-t not-first:border-surface-muted">
                <td className="bg-brand-50 px-7 py-4.5 text-[15px] leading-5.5 font-bold text-ink">
                  <span className="flex items-center gap-3">
                    <CheckDisc />
                    <span>
                      <span className="sr-only">{topic}: </span>
                      {us}
                    </span>
                  </span>
                </td>
                <td className="px-7 py-4.5 text-[15px] leading-5.5 text-ink-500">
                  <span className="flex items-center gap-3">
                    <CrossDisc className="size-5" />
                    {them}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
