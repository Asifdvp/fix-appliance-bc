import { CONTACT_CHANNELS, type ContactChannelId } from "@/content/contact";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { Eyebrow } from "@/shared/ui";
import type { IconComponent } from "@/types";

const ICONS: Record<ContactChannelId, IconComponent> = {
  phone: PhoneIcon,
  whatsapp: WhatsAppIcon,
  hours: ClockIcon,
  area: MapPinIcon,
};

const CARD =
  "flex items-start gap-3.5 rounded-mobile-card bg-surface px-4.5 py-4 text-ink shadow-card lg:gap-4 lg:rounded-card lg:px-6 lg:py-5.5";

/** Phone / WhatsApp cards, hours + base, and the gas-safety strip. */
export default function ContactChannels() {
  return (
    <div className="flex flex-col gap-6 lg:gap-4">
      <div className="flex flex-col gap-2 lg:pb-2">
        <Eyebrow>Get in touch</Eyebrow>
        <h2
          id="contact-title"
          className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-pretty text-ink lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
        >
          Contact Us
        </h2>
        <p className="max-w-115 text-[15px] leading-5.5 text-ink-600 lg:text-sm lg:leading-5.5">
          Need a repair? Call us or use Book a Repair above. Already worked with us? Tell us how it went with the form.
        </p>
      </div>

      {/* One column from lg: the left column is narrow there and the street address needs the full width. */}
      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
        {CONTACT_CHANNELS.map((channel) => {
          const Icon = ICONS[channel.id];
          const linked = "href" in channel;
          const body = (
            <>
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-item lg:size-12 lg:rounded-field",
                  channel.id === "whatsapp" ? "bg-success-soft text-success" : "bg-brand-50 text-brand lg:bg-brand-100",
                )}
              >
                <Icon className="size-5.5" />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5 lg:gap-1">
                <span className="text-xs font-extrabold tracking-[0.8px] text-ink-500 uppercase lg:text-[13px] lg:font-bold lg:tracking-[0.6px]">
                  {channel.label}
                </span>
                <span className="text-[17px] font-extrabold wrap-anywhere lg:text-lg lg:leading-6">
                  {channel.value}
                </span>
                <span className="text-[13px] text-ink-500">{channel.note}</span>
              </span>
            </>
          );
          return (
            <li key={channel.id}>
              {linked ? (
                <a
                  href={channel.href}
                  {...(channel.id === "whatsapp" && { target: "_blank", rel: "noopener noreferrer" })}
                  className={cn(
                    CARD,
                    "transition-all duration-180 hover:text-ink lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover",
                  )}
                >
                  {body}
                </a>
              ) : (
                <div className={CARD}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="flex items-start gap-2.5 rounded-tile bg-emergency-soft px-4 py-3.5 text-sm leading-5 font-semibold text-emergency-ink lg:items-center lg:rounded-panel lg:px-5 lg:py-4">
        <span
          aria-hidden="true"
          className="mt-1.5 size-2 shrink-0 animate-pulse-dot rounded-full bg-emergency motion-reduce:animate-none lg:mt-0"
        />
        Smell gas? Leave the home right away and call your gas utility or 911 from outside. For a water leak or a
        refrigerator that stopped cooling, call us during business hours.
      </p>
    </div>
  );
}
