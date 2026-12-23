import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Line icons on a 24px grid, round caps/joins (design-system iconography). */
function stroke(children: ReactNode, strokeWidth = 2) {
  function Icon(props: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        {children}
      </svg>
    );
  }
  return Icon;
}

function solid(children: ReactNode) {
  function Icon(props: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        {children}
      </svg>
    );
  }
  return Icon;
}

// UI
export const ArrowRightIcon = stroke(
  <>
    <path d="M5 12h13" />
    <path d="M12.5 6l6 6-6 6" />
  </>,
  2.2,
);
export const ArrowLeftIcon = stroke(
  <>
    <path d="M19 12H6" />
    <path d="M11.5 6l-6 6 6 6" />
  </>,
  2.2,
);
export const ChevronDownIcon = stroke(<path d="M6 9l6 6 6-6" />, 2.4);
export const ChevronRightIcon = stroke(<path d="M9.5 5.5l6.5 6.5-6.5 6.5" />, 2.6);
export const MenuIcon = stroke(<path d="M4 7h16M4 12h16M4 17h16" />, 2.2);
export const CloseIcon = stroke(
  <>
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </>,
  2.4,
);
export const CheckIcon = stroke(<path d="M5 12.8l4.4 4.4L19 6.8" />, 2.6);
export const PhoneIcon = stroke(
  <path d="M6.2 3.5h3l1.5 3.8-2.1 1.5a10.8 10.8 0 0 0 5.6 5.6l1.5-2.1 3.8 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.2 5.7a2 2 0 0 1 2-2.2Z" />,
);
export const CalendarIcon = stroke(
  <>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M3 9.5h18M8 3v3M16 3v3" />
  </>,
);
export const CalendarLinesIcon = stroke(
  <>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M3 9.5h18M8 3v3M16 3v3" />
    <path d="M7.5 13.5h3M7.5 17h3M13.5 13.5h3" />
  </>,
  1.8,
);
export const MapPinIcon = stroke(
  <>
    <path d="M20 10.5c0 6.2-8 11.5-8 11.5S4 16.7 4 10.5a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10.2" r="2.8" />
  </>,
);
export const ClipboardCheckIcon = stroke(
  <>
    <path d="M9 3.5h6a1.5 1.5 0 0 1 1.5 1.5v.5h1A2 2 0 0 1 19.5 7.5v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h1V5A1.5 1.5 0 0 1 9 3.5Z" />
    <path d="M8.5 12l1.8 1.8L15 9.2" />
    <path d="M8.5 17h7" />
  </>,
  1.8,
);
export const ShieldCheckIcon = stroke(
  <>
    <path d="M12 2.8l7.5 3v6.1c0 4.6-3.1 8.2-7.5 9.3-4.4-1.1-7.5-4.7-7.5-9.3V5.8l7.5-3Z" />
    <path d="M8.8 11.9l2.3 2.3 4.1-4.5" />
  </>,
);
export const ShieldStarIcon = stroke(
  <>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m12 7.5 1.3 2.7 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4Z" />
  </>,
);
export const HeartOutlineIcon = stroke(
  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />,
);
export const StopwatchIcon = stroke(
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9.5v3.8l2.6 1.7" />
    <path d="M9 2.8h6" />
  </>,
);
export const AwardIcon = stroke(
  <>
    <circle cx="12" cy="9.5" r="6" />
    <path d="M9.2 9.4l1.9 1.9 3.7-4" />
    <path d="M8.4 15l-1.2 6 4.8-2.4 4.8 2.4-1.2-6" />
  </>,
);
export const DollarIcon = stroke(
  <>
    <path d="M12 3v18" />
    <path d="M16 7.5c0-1.7-1.8-2.8-4-2.8s-4 1.1-4 2.8 1.6 2.4 4 3 4.2 1.4 4.2 3.3-1.9 3-4.2 3-4.2-1.2-4.2-3" />
  </>,
);
export const CircleCheckIcon = stroke(
  <>
    <path d="M20.5 8.5a8.5 8.5 0 1 1-3-4.2" />
    <path d="M8.6 11.6l2.6 2.6 8-8.4" />
  </>,
);
export const HomeIcon = stroke(
  <>
    <path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5Z" />
    <path d="M9.5 21v-5.5h5V21" />
  </>,
);
export const ClockIcon = stroke(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 2" />
  </>,
);
export const MailIcon = stroke(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </>,
);
export const CameraIcon = stroke(
  <>
    <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.6l1.4-2h7l1.4 2h1.6A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-9Z" />
    <circle cx="12" cy="13" r="3.5" />
  </>,
);
export const SendIcon = stroke(<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" />);
export const BoltIcon = stroke(<path d="M13.5 2.5L5 13.8h5.5L9.8 21.5 18.5 10h-5.5l.5-7.5Z" />);

export const PlayIcon = solid(<path d="M8 5.2l11 6.8-11 6.8V5.2Z" />);
export const StarIcon = solid(
  <path d="M12 2.6l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.7l-5.9 3.2 1.2-6.6L2.5 9.6l6.6-.9L12 2.6Z" />,
);
export const HeartIcon = solid(
  <path d="M12 20.5l-1.4-1.3C5.4 14.6 2.5 12 2.5 8.7A4.7 4.7 0 0 1 7.2 4c1.7 0 3.3.8 4.3 2.1A5.3 5.3 0 0 1 15.8 4a4.7 4.7 0 0 1 4.7 4.7c0 3.3-2.9 5.9-8.1 10.5L12 20.5Z" />,
);
export const WhatsAppIcon = solid(
  <path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.9L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 19.9Zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.8-.8 2.9.5 2.2 2.6 4.9 5.6 6 1.9.7 2.7.6 3.4.5.6-.1 1.4-.6 1.6-1.2.2-.5.2-1 .1-1.1l-.6-.4Z" />,
);

// Social
export const FacebookIcon = solid(
  <path d="M13.5 21v-7.3h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.4-1.4h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2h-2.5v2.9h2.5V21h3.4Z" />,
);
export const GoogleIcon = solid(
  <path d="M21 11.1h-8.6v3.3h4.9c-.5 2.3-2.4 3.6-4.9 3.6a5.6 5.6 0 0 1 0-11.2c1.4 0 2.6.5 3.6 1.3l2.4-2.4A9 9 0 1 0 12.4 21c5.2 0 8.8-3.6 8.8-8.8 0-.4 0-.8-.2-1.1Z" />,
);
export const LinkedInIcon = solid(
  <path d="M6.9 8.6H4.1V20h2.8V8.6ZM5.5 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM20 13.9c0-3.2-1.7-4.7-4-4.7-1.5 0-2.4.8-2.9 1.5V8.6H10.3V20h2.8v-6c0-1.4.7-2.2 1.9-2.2s1.8.8 1.8 2.2V20H20v-6.1Z" />,
);
export const YouTubeIcon = solid(
  <path d="M21.3 8.2a2.5 2.5 0 0 0-1.8-1.8C17.9 6 12 6 12 6s-5.9 0-7.5.4A2.5 2.5 0 0 0 2.7 8.2C2.3 9.8 2.3 12 2.3 12s0 2.2.4 3.8a2.5 2.5 0 0 0 1.8 1.8C6.1 18 12 18 12 18s5.9 0 7.5-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-3.8.4-3.8s0-2.2-.4-3.8ZM10.1 15V9l5.2 3-5.2 3Z" />,
);
export const XIcon = solid(
  <path d="M17.5 3h3.3l-7.2 8.2L21.8 21h-6l-4.3-5.6L6.5 21H3.2l7.5-8.5L2.9 3h6.1l4 5.3L17.5 3Zm-1.2 16h1.8L7.1 4.9H5.2l11.1 14.1Z" />,
);

// Appliances (services mega-menu)
export const RefrigeratorIcon = stroke(
  <>
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <path d="M5 10h14" />
    <path d="M9 5v2" />
    <path d="M9 13v3" />
  </>,
  1.8,
);
export const WasherIcon = stroke(
  <>
    <rect x="3" y="2" width="18" height="20" rx="2" />
    <circle cx="12" cy="13" r="5" />
    <path d="M7 6h.01" />
    <path d="M11 6h2" />
  </>,
  1.8,
);
export const DryerIcon = stroke(
  <>
    <rect x="3" y="2" width="18" height="20" rx="2" />
    <circle cx="12" cy="13" r="5" />
    <path d="M9.5 13c.8-.8 1.7-.8 2.5 0s1.7.8 2.5 0" />
    <path d="M7 6h.01" />
  </>,
  1.8,
);
export const OvenIcon = stroke(
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 8h18" />
    <rect x="7" y="11" width="10" height="6" rx="1" />
    <path d="M7 5.5h.01" />
    <path d="M11 5.5h.01" />
  </>,
  1.8,
);
export const DishwasherIcon = stroke(
  <>
    <rect x="3" y="2" width="18" height="20" rx="2" />
    <path d="M3 7h18" />
    <path d="M9 11h6" />
    <path d="M7 4.5h.01" />
    <path d="M11 4.5h.01" />
  </>,
  1.8,
);
export const MicrowaveIcon = stroke(
  <>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <rect x="5" y="8" width="10" height="8" rx="1" />
    <path d="M18 9h.01" />
    <path d="M18 12h.01" />
    <path d="M18 15h.01" />
  </>,
  1.8,
);
export const DisposalIcon = stroke(
  <>
    <path d="M4 4h16l-3 7H7z" />
    <rect x="8" y="11" width="8" height="7" rx="1" />
    <path d="M12 18v4" />
  </>,
  1.8,
);
export const CooktopIcon = stroke(
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8.5" cy="9.5" r="2" />
    <circle cx="15.5" cy="9.5" r="2" />
    <circle cx="8.5" cy="15" r="2" />
    <circle cx="15.5" cy="15" r="2" />
  </>,
  1.8,
);
export const IceMakerIcon = stroke(
  <>
    <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z" />
    <path d="M4 6.5l8 4.5 8-4.5" />
    <path d="M12 11v9" />
  </>,
  1.8,
);

// About page
export const DocumentIcon = stroke(
  <>
    <path d="M6 2.8h8l4 4V21H6z" />
    <path d="M14 2.8v4h4" />
    <path d="M9 12h6" />
    <path d="M9 16h6" />
  </>,
);
export const WrenchIcon = stroke(
  <path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6l-2.1 2.1-1.3-1.3-7.7 7.7a2 2 0 0 1-2.8-2.8l7.7-7.7-1.3-1.3L15.6 7.2z" />,
);
export const UserIcon = stroke(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
  </>,
);
