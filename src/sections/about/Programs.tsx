import { LOYALTY_PROGRAM, VETERANS_PROGRAM } from "@/content/about";
import { HeartOutlineIcon, ShieldStarIcon } from "@/shared/icons";
import { Section } from "@/shared/ui";

const TILE = "flex size-13 items-center justify-center rounded-tile";
const CTA =
  "inline-flex h-12 items-center self-start rounded-full px-5.5 text-[15px] font-bold transition-colors duration-180";

/** Target of the Home program cards: Support Our Veterans beside the Customer Loyalty Program. */
export default function Programs() {
  return (
    <Section
      id="giving-back"
      tone="subtle"
      aria-label="Customer programs"
      padding="py-12 lg:py-18"
      className="scroll-mt-28"
      containerClassName="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-6"
      data-reveal
    >
      <div className="flex flex-col gap-4 rounded-hero bg-linear-160 from-ink to-navy px-5.5 py-7 text-white lg:p-11">
        <span className={`${TILE} bg-brand`}>
          <ShieldStarIcon className="size-5.5" />
        </span>
        <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">{VETERANS_PROGRAM.eyebrow}</p>
        <h2 className="text-[26px] leading-[1.2] font-extrabold tracking-[-0.6px] text-pretty lg:text-[34px]">
          {VETERANS_PROGRAM.title}
        </h2>
        {VETERANS_PROGRAM.paragraphs.map((text) => (
          <p key={text.slice(0, 24)} className="text-[15px] leading-[1.6] text-brand-100 lg:text-base">
            {text}
          </p>
        ))}
        <a href={VETERANS_PROGRAM.href} className={`${CTA} bg-white text-brand-hover hover:bg-brand-100`}>
          {VETERANS_PROGRAM.cta}
        </a>
        <p className="text-[13px] text-brand-300">{VETERANS_PROGRAM.note}</p>
      </div>

      <div className="flex flex-col gap-3.5 rounded-hero bg-surface px-5.5 py-6.5 shadow-card lg:px-9 lg:py-10">
        <span className={`${TILE} bg-brand-50 text-brand`}>
          <HeartOutlineIcon className="size-5.5" />
        </span>
        <p className="text-[13px] font-bold tracking-[0.6px] text-brand-ink uppercase">{LOYALTY_PROGRAM.eyebrow}</p>
        <h2 className="text-[22px] leading-[1.25] font-extrabold tracking-[-0.4px] text-pretty text-ink">
          {LOYALTY_PROGRAM.title}
        </h2>
        <p className="text-[15px] leading-[1.6] text-ink-600">{LOYALTY_PROGRAM.description}</p>
        <a
          href={LOYALTY_PROGRAM.href}
          className={`${CTA} mt-auto bg-surface-muted text-ink hover:bg-line hover:text-ink`}
        >
          {LOYALTY_PROGRAM.cta}
        </a>
      </div>
    </Section>
  );
}
