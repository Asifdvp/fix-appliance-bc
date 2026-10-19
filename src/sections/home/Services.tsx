import Image from "next/image";
import { BOOK_HREF } from "@/constants";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon, CheckIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { Badge, Chip, Section, SectionHeader } from "@/shared/ui";
import type { Service } from "@/types";

const BADGES = {
  "most-requested": { label: "Most requested", tone: "brand" },
  "same-day": { label: "Same day fix", tone: "amber" },
} as const;

function ServiceCard({ service }: { service: Service }) {
  const badge = service.badge ? BADGES[service.badge] : null;
  return (
    <li className="group relative flex flex-col gap-3.5 rounded-card bg-surface p-5 shadow-card transition-all duration-180 lg:gap-3 lg:p-5.25 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
      {/* Badge slot keeps images aligned across a row on desktop. */}
      <Badge
        tone={badge?.tone}
        className={cn("absolute top-4 left-5 lg:static lg:self-start", !badge && "hidden lg:invisible lg:inline-flex")}
      >
        {badge?.label ?? "Badge"}
      </Badge>
      <div className="flex h-30 items-center justify-center overflow-hidden lg:h-37.5">
        <Image
          src={service.image}
          alt={service.imageAlt}
          width={320}
          height={320}
          sizes="150px"
          className="max-h-26 w-auto max-w-37.5 object-contain transition-transform duration-350 ease-out-expo lg:max-h-37.5 lg:group-hover:scale-120 motion-reduce:lg:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-col gap-1 lg:contents">
        <h3 className="text-[19px] font-extrabold text-ink lg:text-lg lg:leading-6">{service.name}</h3>
        <p className="text-sm text-ink-500 lg:text-[13px] lg:leading-4.5">{service.models}</p>
      </div>
      <ul className="flex flex-wrap gap-1.5" aria-label={`Common ${service.name.toLowerCase()} problems`}>
        {service.symptoms.map((symptom) => (
          <li key={symptom}>
            <Chip>{symptom}</Chip>
          </li>
        ))}
      </ul>
      <a
        href={BOOK_HREF}
        data-book={service.bookingLabel}
        className="mt-auto flex min-h-11.5 items-center justify-center gap-2 rounded-full bg-surface-muted px-5 text-[15px] font-bold text-ink transition-colors duration-180 hover:bg-line hover:text-ink lg:min-h-0 lg:gap-1.5 lg:py-2.5 lg:text-sm lg:text-ink-800"
      >
        {service.cta}
        <ArrowRightIcon className="size-3.75" />
      </a>
    </li>
  );
}

export default function Services() {
  return (
    <Section id="services" padding="py-12 lg:py-10" containerClassName="flex flex-col gap-7 lg:gap-12" data-reveal>
      <SectionHeader
        eyebrow="Comprehensive home appliance repair"
        title="Select Your Appliance for Fast Repair"
        description="Factory-trained diagnostic service and genuine parts for all residential kitchen and laundry appliances."
        action={
          <span className="inline-flex items-center gap-2 rounded-full bg-success-soft px-3 py-1.5 text-sm leading-4.5 font-semibold text-success-ink shadow-[inset_0_0_0_1px_var(--color-success-ring)] lg:gap-1.5 lg:text-[13px] lg:text-success">
            <CheckIcon className="size-3.25" strokeWidth={2.4} />
            90-Day Parts &amp; Labor Warranty
          </span>
        }
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </ul>
    </Section>
  );
}
