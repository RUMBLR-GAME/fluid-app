"use client";

import { cn } from "@/lib/utils";
import {
  FluidWordmarkOnMint,
  SolanaMark,
  MastercardMark,
} from "@/components/brand/marks";
import { Snowflake } from "@/components/icons";

interface AUDDCardProps {
  cardNumber?: string;
  holder?: string;
  expiry?: string;
  variant?: "default" | "frozen";
  className?: string;
  /** Width of the card. Height is derived from the standard 1.586:1 ratio. */
  width?: number;
}

/**
 * AUDD card — the brand hero element.
 *
 * Standard ISO/IEC 7810 ID-1 ratio (85.60 × 53.98 mm = 1.586:1).
 * Fixed-aspect rendering keeps content from overflowing regardless of viewport.
 *
 * Visual treatment inspired by Revolut's gradient card surfaces — depth via
 * three-stop linear gradient + subtle vertical sheen overlay + chip element.
 */
export function AUDDCard({
  cardNumber = "•••• •••• •••• 4173",
  holder = "Hannah Wright",
  expiry = "12 / 28",
  variant = "default",
  className,
}: AUDDCardProps) {
  const isFrozen = variant === "frozen";

  return (
    <div
      className={cn(
        "relative w-full aspect-[1.586/1] rounded-card overflow-hidden",
        "select-none",
        className
      )}
      style={{
        background: isFrozen
          ? "linear-gradient(135deg, #66CD83 0%, #4DBA6E 100%)"
          : "linear-gradient(140deg, #9CE0AE 0%, #66CD83 45%, #3DAF5C 100%)",
        boxShadow: isFrozen
          ? "0 12px 32px -8px rgba(102, 205, 131, 0.25), 0 0 0 1px rgba(255,255,255,0.04) inset"
          : "0 16px 48px -12px rgba(102, 205, 131, 0.45), 0 0 0 1px rgba(255,255,255,0.08) inset",
      }}
    >
      {/* Subtle sheen overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 50%)",
        }}
      />

      {/* Frozen tint */}
      {isFrozen && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(170,200,225,0.30) 0%, rgba(140,170,200,0.15) 100%)",
          }}
        />
      )}

      {/* Content */}
      <div className="relative h-full p-5 flex flex-col justify-between">
        {/* Top: Fluid + Solana */}
        <div className="flex items-start justify-between">
          <FluidWordmarkOnMint className="h-6 w-auto" />
          <SolanaMark className="h-4 w-5" />
        </div>

        {/* Middle (frozen badge) */}
        {isFrozen && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 pointer-events-none">
            <Snowflake size={28} className="text-mint-ink/85" strokeWidth={2} />
            <span className="t-eyebrow text-mint-ink/70">FROZEN</span>
          </div>
        )}

        {/* Bottom: number + holder + Mastercard */}
        <div className={cn(isFrozen && "opacity-40")}>
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-2.5 min-w-0 flex-1">
              {/* Card number */}
              <div className="flex items-baseline gap-2.5">
                <span className="text-mint-ink/35 tabular text-[15px] font-bold tracking-[0.04em]">
                  ••••
                </span>
                <span className="text-mint-ink/35 tabular text-[15px] font-bold tracking-[0.04em]">
                  ••••
                </span>
                <span className="text-mint-ink/35 tabular text-[15px] font-bold tracking-[0.04em]">
                  ••••
                </span>
                <span className="text-mint-ink tabular text-[15px] font-bold tracking-[0.04em]">
                  4173
                </span>
              </div>
              {/* Holder + expiry */}
              <div className="flex items-center gap-3 text-mint-ink min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70 truncate">
                  {holder}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70 shrink-0">
                  {expiry}
                </span>
              </div>
            </div>
            <MastercardMark className="h-7 w-auto opacity-95 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
