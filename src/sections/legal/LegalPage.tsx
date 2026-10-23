import Link from "next/link";
import { CONTACT, ROUTES, SITE_NAME } from "@/constants";
import { TocNav } from "@/shared/components/TocNav";
import { ChevronRightIcon, MailIcon, PhoneIcon } from "@/shared/icons";
import { CheckDisc, Eyebrow } from "@/shared/ui";
import type { LegalDocument } from "@/types";

const sectionId = (index: number) => `section-${index + 1}`;

/**
 * Text page without a design export (Privacy, Terms): light banner, numbered prose sections and a sticky
 * "On this page" list on desktop. Built only from design-system tokens.
 */
export default function LegalPage({ doc }: { doc: LegalDocument }) {
  const toc = doc.sections.map((s, i) => ({ id: sectionId(i), label: `${i + 1}. ${s.heading}` }));
  return (
    <>
      <section aria-labelledby="page-title" className="bg-surface px-4 pt-4 pb-2 sm:px-6 sm:pt-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-card bg-brand-50 px-5 py-7 shadow-[inset_0_0_0_1px_var(--color-brand-100)] sm:px-8 sm:py-9 lg:gap-5 lg:rounded-hero lg:px-12 lg:py-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-ink-600 sm:text-sm sm:font-semibold">
              <li>
                <Link href={ROUTES.home} className="text-ink-600 hover:text-brand-hover">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRightIcon className="size-3 text-ink-400" />
                <span aria-current="page" className="font-semibold text-ink">
                  {doc.title}
                </span>
              </li>
            </ol>
          </nav>
          <Eyebrow>Legal</Eyebrow>
          <h1
            id="page-title"
            className="-mt-2 text-[30px] leading-8.75 font-extrabold tracking-[-0.9px] text-ink sm:text-[40px] sm:leading-11.5 lg:text-5xl lg:leading-13.5 lg:tracking-[-1.3px]"
          >
            {doc.title}
          </h1>
          <p className="max-w-170 text-[15px] leading-6 text-ink-700 lg:text-[17px] lg:leading-6.75">{doc.intro}</p>
          <p className="text-[13px] font-semibold text-ink-600">Last updated: {doc.updated}</p>
        </div>
      </section>

      <section className="bg-surface px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <article className="flex max-w-190 flex-col gap-9 lg:gap-10">
            {doc.sections.map((section, i) => (
              <section
                key={section.heading}
                id={sectionId(i)}
                aria-labelledby={`${sectionId(i)}-title`}
                className="flex flex-col gap-3.5"
              >
                <h2
                  id={`${sectionId(i)}-title`}
                  className="text-[22px] leading-7 font-extrabold tracking-[-0.4px] text-ink lg:text-2xl lg:leading-8"
                >
                  <span className="mr-2 text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-[15px] leading-6.5 text-ink-700 lg:text-base lg:leading-7">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="flex flex-col gap-2.5">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] leading-6.5 text-ink-700 lg:text-base lg:leading-7"
                      >
                        <CheckDisc className="mt-1 lg:mt-1.25" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside
              aria-labelledby="legal-contact-title"
              className="flex flex-col gap-3 rounded-card bg-surface-subtle p-5 shadow-ring lg:p-7"
            >
              <h2 id="legal-contact-title" className="text-lg font-extrabold text-ink">
                Questions about this page?
              </h2>
              <p className="text-[15px] leading-6 text-ink-600">
                Contact {SITE_NAME}, {CONTACT.town}.
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4.5 text-sm font-bold text-ink-800 shadow-ring hover:text-brand-hover"
                >
                  <PhoneIcon className="size-4 text-brand" />
                  {CONTACT.phone}
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4.5 text-sm font-bold text-ink-800 shadow-ring hover:text-brand-hover"
                >
                  <MailIcon className="size-4 text-brand" />
                  {CONTACT.email}
                </a>
              </div>
            </aside>
          </article>

          <div className="hidden rounded-card bg-surface p-6 shadow-card lg:sticky lg:top-37.5 lg:block">
            <TocNav items={toc} title="On this page" />
          </div>
        </div>
      </section>
    </>
  );
}
