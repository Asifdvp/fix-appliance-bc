import { CheckDisc } from "@/shared/ui";
import type { BlogPost, BlogSection } from "@/types";
import { initials } from "@/shared/lib/utils";
import PostLinks from "./PostLinks";

export const sectionId = (index: number) => `sec-${index + 1}`;

/** Article body: one block per section (h2, paragraphs, checked list, repair tip) and the author card. */
export default function PostArticle({ post, sections }: { post: BlogPost; sections: BlogSection[] }) {
  return (
    <article aria-labelledby="post-title" className="flex max-w-190 flex-col gap-4.5 lg:gap-10">
      {sections.map((section, i) => (
        <section
          key={section.heading}
          id={sectionId(i)}
          aria-labelledby={`${sectionId(i)}-title`}
          className="flex flex-col gap-4.5 lg:gap-4"
        >
          <h2
            id={`${sectionId(i)}-title`}
            className="mt-2 text-[22px] leading-7 font-extrabold tracking-[-0.4px] text-pretty text-ink lg:mt-0 lg:text-[26px] lg:leading-8 lg:tracking-[-0.5px]"
          >
            {section.heading}
          </h2>
          {section.paragraphs.map((text) => (
            <p
              key={text.slice(0, 32)}
              className="text-base leading-6.75 text-pretty text-ink-700 lg:text-[17px] lg:leading-7.25"
            >
              {text}
            </p>
          ))}
          {section.list && (
            <ul className="flex flex-col gap-2.5">
              {section.list.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[15px] text-ink-700 lg:items-start lg:gap-3 lg:text-base lg:leading-6.5"
                >
                  <CheckDisc className="lg:mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {section.tip && (
            <aside
              aria-label="Repair tip"
              className="flex flex-col gap-1.5 rounded-callout bg-brand-50 px-5 py-4.5 lg:rounded-panel lg:px-6 lg:py-5"
            >
              <p className="text-[13px] font-bold tracking-[0.6px] text-brand-ink uppercase">Repair tip</p>
              <p className="text-[15px] leading-6 text-pretty text-ink-800 lg:text-base lg:leading-6.5 lg:text-ink">
                {section.tip}
              </p>
            </aside>
          )}
        </section>
      ))}

      <PostLinks post={post} sections={sections} />

      <footer className="flex items-center gap-3.5 border-t border-line pt-5 lg:gap-4 lg:pt-7">
        <span
          aria-hidden="true"
          className="flex size-13 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[17px] font-extrabold text-brand-hover lg:text-lg"
        >
          {initials(post.author.name)}
        </span>
        <p className="flex flex-col gap-0.5">
          <span className="text-[15px] font-extrabold text-ink lg:text-base">Written by {post.author.name}</span>
          <span className="text-[13px] leading-4.5 text-ink-500 lg:text-sm lg:leading-5">
            {post.author.role} · EPA 608 certified
          </span>
        </p>
      </footer>
    </article>
  );
}
