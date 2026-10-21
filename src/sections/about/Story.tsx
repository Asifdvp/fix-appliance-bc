import Image from "next/image";
import { MILESTONES, STORY } from "@/content/about";
import { cn } from "@/shared/lib/utils";
import { Section, SectionHeader } from "@/shared/ui";

export default function Story() {
  return (
    <Section
      id="story"
      aria-labelledby="story-title"
      padding="py-12 lg:py-16"
      containerClassName="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-14"
      data-reveal
    >
      <div className="flex flex-col gap-6 lg:gap-5">
        <SectionHeader id="story-title" eyebrow="Our story" title={STORY.title} className="[&_h2]:text-pretty" />
        {STORY.paragraphs.map((text) => (
          <p key={text.slice(0, 24)} className="text-[15px] leading-6 text-pretty text-ink-600">
            {text}
          </p>
        ))}
        <div className="relative h-55 overflow-hidden rounded-panel sm:h-70 lg:mt-2 lg:rounded-card">
          <Image
            src={STORY.image}
            alt={STORY.imageAlt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <ol aria-label="Company milestones" className="flex flex-col pl-1 lg:pt-2 lg:pl-0">
        {MILESTONES.map(({ year, title, description }, i) => {
          const last = i === MILESTONES.length - 1;
          return (
            <li
              key={year}
              className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-4 gap-y-1 lg:grid-cols-[72px_24px_minmax(0,1fr)] lg:gap-y-0"
            >
              <p className="col-start-2 row-start-1 text-sm font-extrabold text-brand lg:col-start-1 lg:pt-0.5 lg:text-xl lg:leading-6 lg:text-brand-hover">
                {year}
              </p>
              <div
                aria-hidden="true"
                className="col-start-1 row-span-2 row-start-1 flex flex-col items-center lg:col-start-2 lg:row-span-1"
              >
                <span className="mt-1.25 size-3 shrink-0 rounded-full bg-brand ring-4 ring-brand-100 lg:mt-1.5 lg:size-3.5 lg:ring-5" />
                {!last && <span className="w-0.5 flex-1 bg-brand-100 lg:mt-2" />}
              </div>
              <div
                className={cn(
                  "col-start-2 row-start-2 flex flex-col gap-1 lg:col-start-3 lg:row-start-1 lg:gap-1.5",
                  last ? "pb-0" : "pb-6 lg:pb-9",
                )}
              >
                <h3 className="text-[17px] font-extrabold text-ink lg:text-lg lg:leading-6">{title}</h3>
                <p className="text-sm leading-5 text-pretty text-ink-600 lg:leading-5.5">{description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
