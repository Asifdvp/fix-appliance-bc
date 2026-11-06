import Image from "next/image";
import { OWNER, STORY, type Owner } from "@/content/about";
import { Section, SectionHeader } from "@/shared/ui";

const PHOTO = "relative h-60 overflow-hidden sm:h-80 lg:h-100";

function OwnerCard({ owner }: { owner: Owner }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-mobile-card bg-surface shadow-card">
      <div className={PHOTO}>
        <Image
          src={owner.photo}
          alt={owner.photoAlt}
          fill
          sizes="(min-width: 1024px) 612px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-1 px-4.5 pt-4 pb-4.5 lg:gap-1.5 lg:px-6.5 lg:pt-5.5 lg:pb-6.5">
        <p className="text-xs font-extrabold tracking-[0.8px] text-ink-500 uppercase">Meet the owner</p>
        <h3 className="text-lg font-extrabold text-ink lg:text-[22px]">{owner.name}</h3>
        <p className="text-sm font-semibold text-brand-hover lg:text-[15px]">{owner.role}</p>
        <p className="mt-1 text-sm leading-5.25 text-ink-600 lg:mt-1.5 lg:text-[15px] lg:leading-6">{owner.bio}</p>
      </div>
    </article>
  );
}

/** Story copy beside the owner card; a company photo holds the column until the owner's details arrive. */
export default function Story() {
  return (
    <Section
      id="story"
      aria-labelledby="story-title"
      padding="py-12 lg:py-18"
      containerClassName="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-x-14 lg:gap-y-4"
      data-reveal
    >
      <div className="flex flex-col gap-6 lg:gap-5.5">
        <SectionHeader
          id="story-title"
          eyebrow="Our story"
          title={STORY.title}
          className="lg:[&_h2]:leading-10.5 [&_h2]:text-pretty [&>div]:gap-2 lg:[&>div]:gap-2.5"
        />
        {STORY.paragraphs.map((text) => (
          <p
            key={text.slice(0, 24)}
            className="text-[15px] leading-6 text-pretty text-ink-600 lg:text-base lg:leading-6.5"
          >
            {text}
          </p>
        ))}
      </div>

      <div className="lg:row-span-2">
        {OWNER ? (
          <OwnerCard owner={OWNER} />
        ) : (
          <div className={`${PHOTO} rounded-mobile-card shadow-photo`}>
            <Image
              src={STORY.image}
              alt={STORY.imageAlt}
              fill
              sizes="(min-width: 1024px) 612px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {STORY.gallery.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 lg:gap-4">
          {STORY.gallery.map(({ src, alt }) => (
            <li key={src} className="relative h-35 overflow-hidden rounded-panel lg:h-45">
              <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 298px, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
