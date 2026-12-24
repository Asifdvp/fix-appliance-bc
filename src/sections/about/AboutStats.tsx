import { aboutStats } from "@/content/about";
import { getGoogleRating } from "@/shared/lib/google-rating";

/** Company facts: 2×2 tinted cards on phones/tablets, one divided band on desktop (design: StatBand). */
export default async function AboutStats() {
  const stats = aboutStats(await getGoogleRating());
  return (
    <section id="numbers" aria-label="Fix Appliance in numbers" className="px-4 pt-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-0 lg:rounded-card lg:bg-brand-50 lg:px-2 lg:py-8">
        {stats.map(({ value, label, note }) => (
          <li
            key={label}
            className="flex flex-col gap-1 rounded-panel bg-brand-50 px-4 py-4.5 sm:px-6 sm:py-6 lg:gap-1.5 lg:rounded-none lg:bg-transparent lg:px-7 lg:py-0 lg:not-first:border-l lg:not-first:border-brand-200"
          >
            <p className="text-[28px] leading-8.5 font-extrabold tracking-[-0.6px] text-brand lg:text-[40px] lg:leading-12 lg:tracking-[-1px]">
              {value}
            </p>
            <p className="text-sm font-bold text-ink lg:text-base lg:leading-5.5">{label}</p>
            <p className="text-xs leading-4 text-ink-600 lg:text-sm lg:leading-5">{note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
