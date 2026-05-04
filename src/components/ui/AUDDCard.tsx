"use client";

import { FluidWordmarkOnMint, SolanaMark } from "@/components/brand/Logos";
import { cn } from "@/lib/utils";

interface AUDDCardProps {
  cardNumber?: string;
  holder?: string;
  expiry?: string;
  variant?: "default" | "frozen";
  className?: string;
}

/**
 * The mint AUDD card. Mint gradient surface with Fluid On-mint logo top-left
 * and Solana mark top-right. Frozen variant fades the content under an ice tint.
 */
export function AUDDCard({
  cardNumber = "•••• 4173",
  holder = "Hannah Wright",
  expiry = "12 / 28",
  variant = "default",
  className,
}: AUDDCardProps) {
  const isFrozen = variant === "frozen";
  return (
    <div
      className={cn(
        "relative aspect-[1.65/1] w-full overflow-hidden rounded-[24px] p-6 transition-all",
        className
      )}
      style={{
        background: isFrozen
          ? "linear-gradient(135deg, #66CD83 0%, #3DAF5C 100%)"
          : "linear-gradient(135deg, #9CE0AE 0%, #66CD83 50%, #3DAF5C 100%)",
      }}
    >
      {/* Subtle ice overlay when frozen */}
      {isFrozen && (
        <div
          className="absolute inset-0 backdrop-blur-[2px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(150,180,210,0.25) 0%, rgba(120,150,180,0.15) 100%)",
          }}
        />
      )}

      {/* Top row — Fluid logo + Solana mark */}
      <div className={cn("relative flex items-center justify-between", isFrozen && "opacity-50")}>
        <FluidWordmarkOnMint className="h-8 w-auto" />
        <SolanaMark className="h-5 w-6" />
      </div>

      {/* Frozen state badge */}
      {isFrozen && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span className="text-4xl">❄</span>
          <span className="text-xs font-bold uppercase tracking-eyebrow text-mint-ink">
            Frozen
          </span>
        </div>
      )}

      {/* Card body — number + holder + expiry */}
      <div className={cn("relative mt-auto flex h-full flex-col justify-end pt-12", isFrozen && "opacity-50")}>
        <div className="text-[18px] font-bold tabular tracking-card text-mint-ink">
          {cardNumber}
        </div>
        <div className="mt-2 flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-eyebrow text-mint-ink/70">
              Holder
            </span>
            <span className="text-sm font-semibold text-mint-ink">{holder}</span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] font-bold uppercase tracking-eyebrow text-mint-ink/70">
              {variant === "frozen" ? "FROZEN" : "AUD"}
            </span>
            <span className="text-sm font-semibold text-mint-ink">{expiry}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
