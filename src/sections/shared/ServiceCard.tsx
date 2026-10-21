import Image from "next/image";
import Link from "next/link";
import { BOOK_HREF, ROUTES } from "@/constants";
import { ArrowRightIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { Badge, Chip } from "@/shared/ui";
import type { Service } from "@/types";

const BADGES = {
  "most-requested": { label: "Most requested", tone: "brand" },
  "same-day": { label: "Same day fix", tone: "amber" },
} as const;

const ACTION =
  "mt-auto flex min-h-11.5 items-center justify-center gap-2 rounded-full bg-surface-muted px-5 text-[15px] font-bold text-ink transition-colors duration-180 hover:bg-line hover:text-ink lg:min-h-0 lg:gap-1.5 lg:py-2.5 lg:text-sm lg:text-ink-800";

type ServiceCardProps = {
  service: Service;
  /** `book` opens the booking dialog with the appliance preselected; `detail` links to the service page. */
  action: "book" | "detail";
};

/** One appliance per card (design: ServiceCard) — used on Home and Services. */
export function ServiceCard({ service, action }: ServiceCardProps) {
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
      {action === "book" ? (
        <a href={BOOK_HREF} data-book={service.bookingLabel} className={ACTION}>
          {service.cta}
          <ArrowRightIcon className="size-3.75" />
        </a>
      ) : (
        <Link href={ROUTES.service(service.slug)} className={ACTION}>
          View {service.shortName} Service
          <ArrowRightIcon className="size-3.75" />
        </Link>
      )}
    </li>
  );
}
