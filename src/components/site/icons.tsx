// Re-export commonly used icons and provide fallbacks for brand glyphs that
// were removed from lucide-react.
export { MountainSnow, Mail, Phone, MapPin } from "lucide-react";

type IconProps = React.SVGProps<SVGSVGElement>;

const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Instagram(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Facebook(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Youtube(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M22 8.5a4 4 0 0 0-3-3.5C16.5 4.5 12 4.5 12 4.5s-4.5 0-7 .5A4 4 0 0 0 2 8.5 30 30 0 0 0 2 12a30 30 0 0 0 .5 3.5A4 4 0 0 0 5 19c2.5.5 7 .5 7 .5s4.5 0 7-.5a4 4 0 0 0 3-3.5A30 30 0 0 0 22 12a30 30 0 0 0-.5-3.5z" />
      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
    </svg>
  );
}
