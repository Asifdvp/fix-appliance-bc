import { WARRANTY } from "@/constants";
import { SERVICES } from "@/content/services";
import { ServiceCard } from "@/sections/shared/ServiceCard";
import { CheckIcon } from "@/shared/icons";
import { Section, SectionHeader } from "@/shared/ui";

export default function Services() {
  return (
    <Section id="services" padding="py-12 lg:py-10" containerClassName="flex flex-col gap-7 lg:gap-12" data-reveal>
      <SectionHeader
        eyebrow="Comprehensive home appliance repair"
        title="Select Your Appliance to Book a Repair"
        description="Kitchen appliance repair and laundry appliance repair for homes across Baltimore County, with a professional diagnosis, a clear quote and genuine OEM parts."
        action={
          <span className="inline-flex items-center gap-2 rounded-full bg-success-soft px-3 py-1.5 text-sm leading-4.5 font-semibold text-success-ink shadow-[inset_0_0_0_1px_var(--color-success-ring)] lg:gap-1.5 lg:text-[13px] lg:text-success">
            <CheckIcon className="size-3.25" strokeWidth={2.4} />
            {WARRANTY.title}
          </span>
        }
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <ServiceCard key={service.slug} service={service} action="book" />
        ))}
      </ul>
    </Section>
  );
}
