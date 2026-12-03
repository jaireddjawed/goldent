import type { SVGProps } from "react";
import type { TreatmentSlug } from "@/lib/site";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const TOOTH =
  "M7.2 3C4.9 3 3 4.9 3 7.4c0 2 .8 3.3 1.4 4.7.6 1.4.8 3 1.1 5.3.3 2.4.9 3.6 2 3.6 1.3 0 1.7-1.6 2-3.5.3-1.4.7-2.6 2.5-2.6s2.2 1.2 2.5 2.6c.3 1.9.7 3.5 2 3.5 1.1 0 1.7-1.2 2-3.6.3-2.3.5-3.9 1.1-5.3.6-1.4 1.4-2.7 1.4-4.7C21 4.9 19.1 3 16.8 3c-1.9 0-2.9 1-4.8 1S9.1 3 7.2 3z";

export function ToothIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d={TOOTH} />
    </svg>
  );
}

function EndodonciaIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d={TOOTH} />
      <path d="M10.2 8.5c.4 2 .5 4 .1 6.5M13.8 8.5c-.4 2-.5 4-.1 6.5" />
      <circle cx="12" cy="7.6" r="1.1" />
    </svg>
  );
}

function OrtodonciaIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d={TOOTH} />
      <path d="M2.5 9.5h19" />
      <rect x="6.6" y="8.2" width="2.6" height="2.6" rx=".5" />
      <rect x="14.8" y="8.2" width="2.6" height="2.6" rx=".5" />
    </svg>
  );
}

function EsteticaIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d={TOOTH} />
      <path d="M12 7.2l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" />
      <path d="M19.5 1.5v2.5M18.25 2.75h2.5" />
    </svg>
  );
}

function ImplantesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 3.5c-1.7 0-3 1.2-3 3 0 1.6 1.3 2.5 3 2.5h10c1.7 0 3-.9 3-2.5 0-1.8-1.3-3-3-3-1.5 0-2.6.8-5 .8S8.5 3.5 7 3.5z" />
      <path d="M9 9h6v2.2l-6 1.6M15 12.6l-6 1.6M15 15.8l-6 1.6M10 19l2 2.5 2-2.5" />
      <path d="M15 11.2v6.4M9 12.8v6.2" />
    </svg>
  );
}

function RehabilitacionIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d={TOOTH} />
      <path d="M12 7.5v5M9.5 10h5" />
    </svg>
  );
}

function OdontopediatriaIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d={TOOTH} />
      <circle cx="9.6" cy="8.6" r=".6" fill="currentColor" />
      <circle cx="14.4" cy="8.6" r=".6" fill="currentColor" />
      <path d="M9.8 11.2c1.2 1.1 3.2 1.1 4.4 0" />
    </svg>
  );
}

const map: Record<TreatmentSlug, (p: IconProps) => React.JSX.Element> = {
  endodoncia: EndodonciaIcon,
  ortodoncia: OrtodonciaIcon,
  estetica: EsteticaIcon,
  implantes: ImplantesIcon,
  rehabilitacion: RehabilitacionIcon,
  odontopediatria: OdontopediatriaIcon,
};

export function TreatmentIcon({ slug, ...props }: IconProps & { slug: TreatmentSlug }) {
  const Icon = map[slug];
  return <Icon {...props} />;
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36A9.42 9.42 0 0 1 2.63 12C2.63 6.8 6.86 2.57 12.06 2.57c2.52 0 4.88.98 6.66 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43zm8.02-17.45A11.26 11.26 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.94 1.51 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01z" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 3.5h3.2l1.6 4-2 1.3a11 11 0 0 0 5.4 5.4l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
