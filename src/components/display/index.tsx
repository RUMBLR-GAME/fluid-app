"use client";

import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/mock/data";

/**
 * Eyebrow label — uppercase 11px, +18% tracking, mint-glow at 70%.
 * Used sparingly: section headers, status labels.
 */
export function Eyebrow({
  children,
  className,
  tone = "mint",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "mint" | "muted" | "warning";
}) {
  return (
    <span
      className={cn(
        "t-eyebrow",
        tone === "mint" && "text-mint-glow/70",
        tone === "muted" && "text-white/40",
        tone === "warning" && "text-warning/80",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Counter — plain styled number. Calm by default. No glow.
 * Use AmountDisplay for AUD-formatted hero numbers.
 */
export function Counter({
  children,
  glow = false,
  className,
}: {
  children: React.ReactNode;
  glow?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "tabular text-white",
        glow && "glow-counter",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * AmountDisplay — the canonical big-currency component.
 * Splits dollars and cents visually. Optional sign and glow.
 */
interface AmountDisplayProps {
  amount: number;
  size?: "sm" | "md" | "lg" | "xl" | "display";
  glow?: boolean;
  sign?: "" | "+" | "−";
  tone?: "white" | "mint" | "danger";
  className?: string;
}

const SIZE_MAP = {
  sm: { dollar: "t-h2", cents: "t-h3" },     // 28/22
  md: { dollar: "t-h1", cents: "t-h3" },     // 34/22
  lg: { dollar: "t-hero", cents: "t-h2" },   // 48/28
  xl: { dollar: "t-display", cents: "t-h1" }, // 72/34
  display: { dollar: "t-display", cents: "t-h2" },
} as const;

export function AmountDisplay({
  amount,
  size = "lg",
  glow = false,
  sign = "",
  tone = "white",
  className,
}: AmountDisplayProps) {
  const dollars = Math.floor(Math.abs(amount));
  const cents = Math.round((Math.abs(amount) % 1) * 100)
    .toString()
    .padStart(2, "0");

  const sizes = SIZE_MAP[size];

  const toneClass =
    tone === "mint"
      ? "text-mint"
      : tone === "danger"
      ? "text-danger"
      : "text-white";

  return (
    <span
      className={cn(
        "inline-flex items-baseline tabular font-semibold",
        toneClass,
        glow && "glow-counter",
        className
      )}
    >
      {sign && (
        <span className={cn(sizes.cents, "mr-0.5")}>
          {sign}
        </span>
      )}
      <span className={cn(sizes.cents, "self-start mt-1")}>$</span>
      <span className={sizes.dollar}>{dollars.toLocaleString("en-AU")}</span>
      <span className={cn(sizes.cents, "opacity-60")}>.{cents}</span>
    </span>
  );
}

/**
 * Avatar — circle with initials. Consistent sizing.
 */
interface AvatarProps {
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: "neutral" | "mint";
  className?: string;
}

const AVATAR_SIZE = {
  xs: { wrapper: "h-7 w-7", text: "text-[11px]" },
  sm: { wrapper: "h-9 w-9", text: "text-[13px]" },
  md: { wrapper: "h-11 w-11", text: "text-[14px]" },
  lg: { wrapper: "h-14 w-14", text: "text-[17px]" },
  xl: { wrapper: "h-20 w-20", text: "text-[22px]" },
} as const;

export function Avatar({
  name,
  size = "md",
  tone = "neutral",
  className,
}: AvatarProps) {
  const initials = getInitials(name);
  const sizing = AVATAR_SIZE[size];

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full font-semibold shrink-0",
        sizing.wrapper,
        sizing.text,
        tone === "mint"
          ? "bg-mint/[0.08] text-mint-glow ring-1 ring-mint/15"
          : "bg-white/[0.06] text-white/80",
        className
      )}
    >
      {initials}
    </div>
  );
}
