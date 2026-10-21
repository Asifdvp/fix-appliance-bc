import Image from "next/image";
import { TEAM } from "@/content/about";
import { UserIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function Team() {
  return (
    <Section
      id="team"
      aria-labelledby="team-title"
      padding="py-12 lg:py-16"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="team-title"
        eyebrow="Our team"
        title="Meet the Technicians"
        description="Background-checked, uniformed and trained on the brands in your kitchen."
        descriptionClassName="leading-5.5 lg:leading-5.5 lg:text-ink-600"
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
        {TEAM.map(({ name, role, years, credentials, photo }) => (
          <li
            key={name}
            className="flex flex-col overflow-hidden rounded-mobile-card bg-surface shadow-card lg:rounded-card lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
          >
            <div className="relative h-37.5 bg-surface-muted sm:h-50 md:aspect-4/5 md:h-auto">
              {photo ? (
                <Image
                  src={photo}
                  alt={`${name}, ${role}`}
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover"
                />
              ) : (
                // Portrait placeholder until real team photos are supplied (BACKLOG).
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-b from-brand-50 to-brand-100/70"
                >
                  <span className="flex size-16 items-center justify-center rounded-full bg-surface text-xl font-extrabold text-brand-hover shadow-ring lg:size-20 lg:text-2xl">
                    {initials(name)}
                  </span>
                  <UserIcon className="size-4 text-brand-300" />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-0.75 px-3 pt-3 pb-3.5 sm:px-4 lg:gap-1.5 lg:px-5.5 lg:pt-5 lg:pb-5.5">
              <h3 className="text-[15px] font-extrabold text-ink lg:text-lg lg:leading-6">{name}</h3>
              <p className="text-xs leading-4 font-semibold text-brand-hover lg:text-sm lg:leading-5">{role}</p>
              <div className="mt-1.5 flex flex-col gap-0.5 text-xs text-ink-500 lg:mt-2 lg:gap-1 lg:border-t lg:border-surface-muted lg:pt-3 lg:text-[13px] lg:leading-4.5">
                <p>
                  <strong className="font-bold text-ink lg:text-ink-700">{years}</strong> experience
                </p>
                <p className="text-[11px] leading-3.75 lg:text-[13px] lg:leading-4.5">{credentials}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
