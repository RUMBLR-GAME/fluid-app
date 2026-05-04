"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * Eyebrow label — uppercase, mint-glow @ 70%, +18% tracking, Inter Bold 11px.
 * The most-used label style across the app.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-[11px] font-bold uppercase tracking-eyebrow text-mint-glow/70",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Counter — Bold tabular numbers with -3% tracking. By default no glow (calm).
 * Add `glow` prop only on hero/celebratory moments.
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
        "font-bold tabular tracking-hero text-white",
        glow && "glow-counter",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Screen header — back arrow + centred title + optional right action.
 * Used on every non-tab screen.
 */
export function ScreenHeader({
  title,
  rightSlot,
  onBack,
  className,
}: {
  title?: string;
  rightSlot?: React.ReactNode;
  onBack?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const handleBack = onBack || (() => router.back());
  return (
    <div className={cn("flex h-[60px] items-center px-4", className)}>
      <button
        onClick={handleBack}
        className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 hover:text-white"
        aria-label="Back"
      >
        <ChevronLeft size={24} />
      </button>
      <div className="flex-1 text-center text-[17px] font-semibold tracking-body text-white">
        {title}
      </div>
      <div className="flex h-10 w-10 items-center justify-center">
        {rightSlot}
      </div>
    </div>
  );
}

/**
 * Tinted action button affordance — mint @ 8% bg, mint stroke @ 16%, mint-glow icon.
 * Used on Home action row (Send/Request/Scan/Top up) + Card detail row + similar.
 */
export function ActionButton({
  icon: Icon,
  label,
  onClick,
  className,
}: {
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  label: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 transition-transform active:scale-95",
        className
      )}
    >
      <div className="affordance-mint flex h-[60px] w-[60px] items-center justify-center rounded-full">
        <Icon size={22} className="text-mint-glow" />
      </div>
      <span className="text-xs font-semibold text-white/85">{label}</span>
    </button>
  );
}

/**
 * Primary CTA pill — mint background, mint-ink text. The "Send $20" / "Done" / "Continue" pattern.
 */
export function PrimaryCTA({
  children,
  onClick,
  disabled,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "h-[56px] w-full rounded-full bg-mint font-semibold text-mint-ink transition-all active:scale-[0.98]",
        "disabled:bg-mint/40 disabled:text-mint-ink/50",
        className
      )}
    >
      {children}
    </button>
  );
}

/**
 * Secondary ghost CTA — white at 70%, no background.
 */
export function SecondaryCTA({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-[56px] w-full rounded-full font-semibold text-white/70 hover:text-white",
        className
      )}
    >
      {children}
    </button>
  );
}
