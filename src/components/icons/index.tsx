import { cn } from "@/lib/utils";

/**
 * Bespoke icon library — every icon drawn to match the same visual rhythm.
 * Stroke 1.6, square caps, square joins, 24px viewBox.
 *
 * Three sizes only:
 *   sm = 18px (list rows, secondary)
 *   md = 22px (action buttons, primary affordances)
 *   lg = 28px (empty states, hero)
 */

type IconSize = "xs" | "sm" | "md" | "lg";

const SIZES: Record<IconSize, number> = {
  xs: 14,
  sm: 18,
  md: 22,
  lg: 28,
};

interface IconProps {
  size?: IconSize | number;
  className?: string;
  strokeWidth?: number;
}

function getSize(size: IconProps["size"] = "md"): number {
  return typeof size === "number" ? size : SIZES[size];
}

function Base({
  children,
  size,
  className,
  strokeWidth = 1.6,
  fill = "none",
  viewBox = "0 0 24 24",
}: IconProps & { children: React.ReactNode; fill?: string; viewBox?: string }) {
  const px = getSize(size);
  return (
    <svg
      width={px}
      height={px}
      viewBox={viewBox}
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("inline-block shrink-0", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

// === Navigation ===
export const ChevronLeft = (p: IconProps) => (
  <Base {...p}><path d="M15 18l-6-6 6-6" /></Base>
);
export const ChevronRight = (p: IconProps) => (
  <Base {...p}><path d="M9 18l6-6-6-6" /></Base>
);
export const Close = (p: IconProps) => (
  <Base {...p}><path d="M18 6L6 18M6 6l12 12" /></Base>
);

// === Actions ===
export const Send = (p: IconProps) => (
  <Base {...p}>
    <path d="M22 2L11 13" />
    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </Base>
);
export const ArrowDownLeft = (p: IconProps) => (
  <Base {...p}>
    <path d="M17 7L7 17" />
    <path d="M17 17H7V7" />
  </Base>
);
export const ScanQR = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 7V5a2 2 0 012-2h2" />
    <path d="M17 3h2a2 2 0 012 2v2" />
    <path d="M21 17v2a2 2 0 01-2 2h-2" />
    <path d="M7 21H5a2 2 0 01-2-2v-2" />
    <rect x="7" y="7" width="3" height="3" />
    <rect x="14" y="7" width="3" height="3" />
    <rect x="7" y="14" width="3" height="3" />
    <path d="M14 14h.01M17 14v.01M14 17v.01M17 17h.01" />
  </Base>
);
export const Plus = (p: IconProps) => (
  <Base {...p}><path d="M12 5v14M5 12h14" /></Base>
);

// === Tabs ===
export const HomeTab = (p: IconProps & { filled?: boolean }) => {
  if (p.filled) {
    return (
      <Base {...p} fill="currentColor" strokeWidth={0}>
        <path d="M11.13 2.45a1.4 1.4 0 011.74 0l8 6.4c.34.27.53.68.53 1.1V20a2 2 0 01-2 2h-3a1 1 0 01-1-1v-5a2 2 0 00-2-2h-2a2 2 0 00-2 2v5a1 1 0 01-1 1H5a2 2 0 01-2-2V9.95c0-.42.2-.83.53-1.1l8-6.4z" />
      </Base>
    );
  }
  return (
    <Base {...p}>
      <path d="M3 9.95l9-7.2 9 7.2V20a2 2 0 01-2 2h-3v-7h-8v7H5a2 2 0 01-2-2V9.95z" />
    </Base>
  );
};
export const ActivityTab = (p: IconProps & { filled?: boolean }) => {
  if (p.filled) {
    return (
      <Base {...p} fill="currentColor" strokeWidth={0}>
        <path d="M5 3a2 2 0 00-2 2v15a1 1 0 001.55.83L8 18.2l3.45 2.63a1 1 0 001.1 0L16 18.2l3.45 2.63A1 1 0 0021 20V5a2 2 0 00-2-2H5zm2.5 5h9a.75.75 0 010 1.5h-9a.75.75 0 010-1.5zm0 4h6a.75.75 0 010 1.5h-6a.75.75 0 010-1.5z" />
      </Base>
    );
  }
  return (
    <Base {...p}>
      <path d="M4 4a1 1 0 011-1h14a1 1 0 011 1v16l-4-3-4 3-4-3-4 3V4z" />
      <path d="M8 9h8M8 13h5" />
    </Base>
  );
};
export const CardTab = (p: IconProps & { filled?: boolean }) => {
  if (p.filled) {
    return (
      <Base {...p} fill="currentColor" strokeWidth={0}>
        <path d="M3 7a2 2 0 012-2h14a2 2 0 012 2v2H3V7zm0 4h18v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6zm3 4h4v2H6v-2z" />
      </Base>
    );
  }
  return (
    <Base {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h2" />
    </Base>
  );
};
export const ProfileTab = (p: IconProps & { filled?: boolean }) => {
  if (p.filled) {
    return (
      <Base {...p} fill="currentColor" strokeWidth={0}>
        <path d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4 20.5a8 8 0 0116 0 .5.5 0 01-.5.5h-15a.5.5 0 01-.5-.5z" />
      </Base>
    );
  }
  return (
    <Base {...p}>
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4 21a8 8 0 0116 0" />
    </Base>
  );
};

export const EarnTab = (p: IconProps & { filled?: boolean }) => {
  if (p.filled) {
    return (
      <Base {...p} fill="currentColor" strokeWidth={0}>
        <path d="M3.5 16.5a1 1 0 001.4 0L9 12.4l3 3a1 1 0 001.4 0L21 7.4V11a1 1 0 002 0V5a1 1 0 00-1-1h-6a1 1 0 100 2h3.6l-7.1 7.1-3-3a1 1 0 00-1.4 0l-5.5 5.5a1 1 0 000 1.4z" />
      </Base>
    );
  }
  return (
    <Base {...p}>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M17 7h4v4" />
    </Base>
  );
};

// === Feature icons ===
export const Trending = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M17 7h4v4" />
  </Base>
);
export const Split = (p: IconProps) => (
  <Base {...p}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="12" cy="18" r="3" />
    <path d="M9 8l3 7M15 8l-3 7" />
  </Base>
);
export const Repeat = (p: IconProps) => (
  <Base {...p}>
    <path d="M17 2l4 4-4 4" />
    <path d="M3 11v-1a4 4 0 014-4h14" />
    <path d="M7 22l-4-4 4-4" />
    <path d="M21 13v1a4 4 0 01-4 4H3" />
  </Base>
);
export const Gift = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 12v9H4v-9" />
    <rect x="2" y="7" width="20" height="5" />
    <path d="M12 22V7" />
    <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
  </Base>
);
export const FileText = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
  </Base>
);

// === Settings icons ===
export const Bell = (p: IconProps) => (
  <Base {...p}>
    <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 01-3.4 0" />
  </Base>
);
export const Shield = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </Base>
);
export const ShieldAlert = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 8v4M12 16v.01" />
  </Base>
);
export const User = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="7.5" r="4" />
    <path d="M4 21a8 8 0 0116 0" />
  </Base>
);
export const Help = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3M12 17h.01" />
  </Base>
);
export const SignOut = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
  </Base>
);
export const Lock = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 018 0v4" />
  </Base>
);
export const Key = (p: IconProps) => (
  <Base {...p}>
    <circle cx="7.5" cy="15.5" r="4" />
    <path d="M10.5 12.5L21 2l-3 3 2 2-3 3 2 2-3 3" />
  </Base>
);
export const Phone = (p: IconProps) => (
  <Base {...p}>
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
  </Base>
);
export const Mail = (p: IconProps) => (
  <Base {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 7l10 6 10-6" />
  </Base>
);
export const Message = (p: IconProps) => (
  <Base {...p}>
    <path d="M21 11.5a8.4 8.4 0 01-9 8.4l-7 1 1-6a8.4 8.4 0 1115-3.4z" />
  </Base>
);

// === States / chrome ===
export const Snowflake = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 2v20M2 12h20" />
    <path d="M5.5 5.5l13 13M5.5 18.5l13-13" />
    <path d="M9 4.5L12 6l3-1.5M9 19.5L12 18l3 1.5M4.5 9L6 12l-1.5 3M19.5 9L18 12l1.5 3" />
  </Base>
);
export const Eye = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Base>
);
export const EyeOff = (p: IconProps) => (
  <Base {...p}>
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c5 0 9 4 10 8a18.5 18.5 0 01-2.16 3.19" />
    <path d="M6.61 6.61A13.5 13.5 0 002 12c1 4 5 8 10 8a9.74 9.74 0 005.39-1.61" />
    <path d="M14.12 14.12a3 3 0 11-4.24-4.24" />
    <path d="M2 2l20 20" />
  </Base>
);
export const Search = (p: IconProps) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </Base>
);
export const Check = (p: IconProps) => (
  <Base {...p} strokeWidth={2.4}><path d="M5 12l5 5L20 6" /></Base>
);
export const X = (p: IconProps) => (
  <Base {...p} strokeWidth={2.4}><path d="M18 6L6 18M6 6l12 12" /></Base>
);
export const ArrowUpRight = (p: IconProps) => (
  <Base {...p}><path d="M7 17L17 7M7 7h10v10" /></Base>
);
export const Wifi = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 13a10 10 0 0114 0M8.5 16.5a5 5 0 017 0M2 8.82a15 15 0 0120 0" />
    <circle cx="12" cy="20" r="0.5" />
  </Base>
);
export const WifiOff = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 2l20 20M8.5 16.5a5 5 0 017 0" />
    <path d="M2 8.82a15 15 0 014.2-3.16M10.66 5.05A15 15 0 0122 8.82M16.85 11.25a10 10 0 014.15 1.78M5 13a10 10 0 015.42-2.83" />
    <circle cx="12" cy="20" r="0.5" />
  </Base>
);
export const ScanFace = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
    <path d="M9 9h.01M15 9h.01M9 15s1 1.5 3 1.5 3-1.5 3-1.5" />
  </Base>
);
export const Copy = (p: IconProps) => (
  <Base {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </Base>
);
export const Image = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </Base>
);
export const Link = (p: IconProps) => (
  <Base {...p}>
    <path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.5 1.5" />
    <path d="M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.5-1.5" />
  </Base>
);
export const Calendar = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </Base>
);
export const Download = (p: IconProps) => (
  <Base {...p}>
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </Base>
);
export const Smartphone = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <path d="M12 18h.01" />
  </Base>
);
export const BookOpen = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2zM22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
  </Base>
);
export const Scale = (p: IconProps) => (
  <Base {...p}>
    <path d="M16 16l3-8 3 8a6 6 0 01-6 0M2 16l3-8 3 8a6 6 0 01-6 0M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </Base>
);

export const Backspace = (p: IconProps) => (
  <Base {...p}>
    <path d="M21 4H8l-7 8 7 8h13a2 2 0 002-2V6a2 2 0 00-2-2zM18 9l-6 6M12 9l6 6" />
  </Base>
);

export const Sparkles = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3l2 5.5L19.5 11 14 13l-2 5.5L10 13 4.5 11 10 8.5 12 3z" />
    <path d="M19 17l.7 1.8L21.5 19.5 19.7 20.2 19 22l-.7-1.8L16.5 19.5 18.3 18.8 19 17z" />
  </Base>
);
