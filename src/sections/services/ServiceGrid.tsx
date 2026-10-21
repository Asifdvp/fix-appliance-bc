import { SERVICES } from "@/content/services";
import { ServiceCard } from "@/sections/shared/ServiceCard";

export default function ServiceGrid() {
  return (
    <section
      id="all-services"
      aria-labelledby="all-services-title"
      className="px-4 pt-6 pb-12 sm:px-6 sm:pt-4 lg:px-8 lg:pb-14"
    >
      <h2 id="all-services-title" className="sr-only">
        Appliances we repair
      </h2>
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <ServiceCard key={service.slug} service={service} action="detail" />
        ))}
      </ul>
    </section>
  );
}
