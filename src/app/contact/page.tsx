import type { Metadata } from "next";
import { CONTACT, HOURS, ROUTES, WARRANTY } from "@/constants";
import { CONTACT_FAQS } from "@/content/faq";
import ContactChannels from "@/sections/contact/ContactChannels";
import { FeedbackForm } from "@/sections/contact/FeedbackForm";
import Faq from "@/sections/shared/Faq";
import ServiceArea from "@/sections/shared/ServiceArea";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

// TODO(BACKLOG): canonical URL, OpenGraph and LocalBusiness JSON-LD once the domain is known.
export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Appliance Repair in Baltimore County",
  description: `Call ${CONTACT.phone} or message us on WhatsApp. Open ${HOURS.long}. Questions, feedback or a concern about a past repair? We read every message.`,
  path: ROUTES.contact,
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Contact" }]}
        eyebrow="Contact us"
        size="base"
        title="We’re Here to Listen"
        lead="Questions, feedback or a concern about a past repair? Reach us by phone or WhatsApp, or send us a message with the form below."
        trust={["We Read Every Message", "Locally Owned & Operated", HOURS.short, WARRANTY.title]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance repair in progress on a front-load washer"
      />
      <section aria-labelledby="contact-title" className="bg-surface px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-4 lg:pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          <ContactChannels />
          <FeedbackForm />
        </div>
      </section>
      <ServiceArea />
      <Faq items={CONTACT_FAQS} />
      <RevealOnScroll />
    </>
  );
}
