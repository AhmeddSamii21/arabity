import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export function IconSearch(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

export function IconMapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
    </svg>
  );
}

export function IconUsers(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20" />
      <circle cx="9" cy="7.5" r="3.5" />
      <path d="M22 20v-1.5a4 4 0 0 0-3-3.87M16.5 4.2a3.5 3.5 0 0 1 0 6.6" />
    </svg>
  );
}

export function IconGear(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 4v16M12 4v10M18 4v7" />
      <path d="M4.5 6h3M10.5 8h3M16.5 5h3" />
      <circle cx="6" cy="20" r="1.4" />
      <circle cx="12" cy="14" r="1.4" />
      <circle cx="18" cy="11" r="1.4" />
    </svg>
  );
}

export function IconFuel(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12" />
      <path d="M4 10h10M14 8h1.5a2.5 2.5 0 0 1 2.5 2.5V15a1.8 1.8 0 0 0 3.6 0v-3l-2.1-2.1" />
      <path d="M6 6h6" />
    </svg>
  );
}

export function IconStar(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <path d="m12 2.6 2.83 5.74 6.34.92-4.59 4.47 1.09 6.31L12 17l-5.67 2.98 1.09-6.31-4.59-4.47 6.34-.92Z" />
    </svg>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function IconCheckCircle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.7 2.7L16 9.5" />
    </svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h2.6a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L6.8 9.4a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 22s8-3.6 8-10V5.3L12 2 4 5.3V12c0 6.4 8 10 8 10Z" />
      <path d="m8.5 11.7 2.4 2.4 4.6-5" />
    </svg>
  );
}

export function IconHeadset(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="2" y="14" width="4" height="7" rx="2" />
      <rect x="18" y="14" width="4" height="7" rx="2" />
      <path d="M20 21a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}

export function IconCar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 16.5 6.6 11A3 3 0 0 1 9.5 9h5a3 3 0 0 1 2.9 2l1.6 5.5" />
      <path d="M3 16.5h18v3a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1h-11v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
      <circle cx="7.5" cy="17" r="1.2" />
      <circle cx="16.5" cy="17" r="1.2" />
    </svg>
  );
}

export function IconKey(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="8" cy="15" r="4" />
      <path d="m10.9 12.1 8.6-8.6M16.5 6.5l2 2M14 9l2 2" />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconFilter(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  );
}

export function IconRoute(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h6a4 4 0 0 0 4-4V8" />
    </svg>
  );
}

export function IconGauge(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.2 18a9 9 0 1 1 15.6 0" />
      <path d="m12 14 4-4" />
      <circle cx="12" cy="14" r="1.6" />
    </svg>
  );
}

export function IconSparkle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9Z" />
      <path d="M18.5 16.5 19.2 18.4 21 19l-1.8.7-.7 1.8-.7-1.8L16 19l1.8-.6Z" />
    </svg>
  );
}

export function IconClipboard(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="4" width="14" height="18" rx="2.5" />
      <path d="M9 4V3h6v1M9 9h6M9 13h6M9 17h4" />
    </svg>
  );
}

export function IconWallet(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" />
      <path d="M16 13h2M3 9v10" />
    </svg>
  );
}

export function IconPercent(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M19 5 5 19" />
      <circle cx="7.2" cy="7.2" r="2.4" />
      <circle cx="16.8" cy="16.8" r="2.4" />
    </svg>
  );
}

export function IconSnowflake(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17" />
      <path d="m9.2 3.4 2.8 2.6 2.8-2.6M9.2 20.6l2.8-2.6 2.8 2.6" />
      <path d="m4.6 9.8 3.5-.7-.7-3.5M19.4 14.2l-3.5.7.7 3.5M19.4 9.8l-3.5-.7.7-3.5M4.6 14.2l3.5.7-.7 3.5" />
    </svg>
  );
}

export function IconScreen(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="12" rx="2.4" />
      <path d="M9 20h6M12 16v4" />
      <path d="M7.5 8.5h5M7.5 11.5h2.5" />
      <path d="M16.3 9.6h.01M18 11.4h.01" />
    </svg>
  );
}

export function IconCamera(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8.6A2.6 2.6 0 0 1 5.6 6h1.7l1.2-2h7l1.2 2h1.7A2.6 2.6 0 0 1 21 8.6v8A2.6 2.6 0 0 1 18.4 19H5.6A2.6 2.6 0 0 1 3 16.6Z" />
      <circle cx="12" cy="12.3" r="3.4" />
      <path d="M17.8 9.2h.01" />
    </svg>
  );
}

export function IconBluetooth(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 8l10 8-5 5V3l5 5L7 16" />
    </svg>
  );
}

export function IconParkingSensor(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 11.5a8 8 0 0 1 16 0" />
      <path d="M7.2 11.5a4.8 4.8 0 0 1 9.6 0" />
      <circle cx="12" cy="14.6" r="2" />
      <path d="M6 19h12" />
    </svg>
  );
}

export function IconCruise(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="m12 14 4.4-4.4" />
      <circle cx="12" cy="14" r="1.6" />
      <path d="M8 2.8 6 5.2M16 2.8l2 2.4" />
    </svg>
  );
}

export function IconUsb(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21V4" />
      <path d="m9 7 3-3 3 3" />
      <path d="m8 12 4-2.5 4 2.5" />
      <circle cx="8" cy="13.4" r="1.5" />
      <rect x="14.4" y="13.6" width="3.2" height="3.2" rx="0.7" />
      <path d="M12 18H9.5A1.5 1.5 0 0 1 8 16.5v-1.6" />
    </svg>
  );
}

export function IconSeat(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4.5A2.5 2.5 0 0 1 9.5 2h1A2.5 2.5 0 0 1 13 4.5V10H7Z" />
      <path d="M5.5 10h8a3 3 0 0 1 3 3v2.5h-11Z" />
      <path d="M5.5 15.5V20M16.5 15.5V20M8.5 20h8" />
    </svg>
  );
}

export function IconSunroof(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 14.5 5.6 7A3 3 0 0 1 8.4 5h7.2a3 3 0 0 1 2.8 2l2 7.5" />
      <rect x="7" y="8.6" width="10" height="3.9" rx="1" />
      <path d="M3 14.5h18v3.2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

export function IconSteering(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M3 12h6M15 12h6M12 15v6" />
    </svg>
  );
}

export function IconLeaf(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 4C10.5 4 4 9 4 16a4 4 0 0 0 4 4c7 0 12-6.5 12-16Z" />
      <path d="M4 20c4.2-4.3 8.4-7.1 13.4-9.1" />
    </svg>
  );
}

export function IconAwd(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="M8.2 6h7.6M6 8.2v7.6M18 8.2v7.6M8.2 18h7.6" />
    </svg>
  );
}

export function IconSound(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 9.5v5h4l5 4.2V5.3L8 9.5Z" />
      <path d="M16.6 9.2a4 4 0 0 1 0 5.6M19.2 6.6a7.6 7.6 0 0 1 0 10.8" />
    </svg>
  );
}

export function IconLight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9.2 18h5.6M10.4 21h3.2" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.8.6 1.5 1.3 1.5 2.1h4c0-.8.7-1.5 1.5-2.1A6 6 0 0 0 12 3Z" />
    </svg>
  );
}

export function IconPhoneConnect(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="7" y="2.2" width="10" height="19.6" rx="2.6" />
      <path d="M10.4 19.2h3.2" />
      <path d="m10.4 7.8 4 2.6-4 2.6Z" />
    </svg>
  );
}

export function IconTrash(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M9 7V4h6v3M6.5 7l.9 12.5h9.2L17.5 7" />
      <path d="M10.2 11v5M13.8 11v5" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
