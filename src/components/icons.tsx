type IconProps = {
  className?: string;
};

const shared = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="M4.25 11.75 11.75 4.25M5.75 4.25h6v6" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="M8 2.75v10.5M3.75 9 8 13.25 12.25 9" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="m3 8.25 3.1 3.1L13 4.5" />
    </svg>
  );
}

export function Copy({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1" />
    </svg>
  );
}

export function Pause({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="M5.75 3.75v8.5M10.25 3.75v8.5" />
    </svg>
  );
}

export function Play({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="M5.25 3.5v9l7-4.5-7-4.5Z" />
    </svg>
  );
}

export function Menu({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    </svg>
  );
}

export function Close({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
    </svg>
  );
}

export function Github({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .6a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.1c-3.17.69-3.84-1.34-3.84-1.34-.52-1.31-1.27-1.66-1.27-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.75 1.17 1.75 1.17 1.02 1.74 2.66 1.24 3.31.95.1-.74.4-1.24.72-1.52-2.54-.29-5.2-1.27-5.2-5.64 0-1.25.44-2.27 1.17-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.3 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.48 3.13-1.17 3.13-1.17.63 1.58.24 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.38-2.67 5.35-5.21 5.63.41.35.77 1.05.77 2.12v3.14c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .6Z" />
    </svg>
  );
}
