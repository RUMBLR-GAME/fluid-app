"use client";

import { cn } from "@/lib/utils";

/**
 * Primary CTA button.
 * Always 56px tall, full width unless overridden.
 * Mint background, mint-ink text, semibold.
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "lg",
  className,
  children,
  ...rest
}: ButtonProps) {
  const variants = {
    primary: "bg-mint text-mint-ink hover:bg-mint-glow",
    secondary: "bg-white/[0.06] text-white hover:bg-white/[0.1]",
    ghost: "text-white/70 hover:text-white",
    danger: "bg-danger/15 text-danger ring-1 ring-danger/25 hover:bg-danger/20",
  };
  const sizes = {
    md: "h-12 px-5 text-[15px]",
    lg: "h-14 px-6 text-[16px]",
  };
  return (
    <button
      className={cn(
        "w-full rounded-full font-semibold tracking-tight transition-all",
        "active:scale-[0.98] disabled:active:scale-100",
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/**
 * Icon button — circular tap target, 40×40.
 * For headers, secondary actions.
 */
interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md";
  tone?: "default" | "tinted";
}

export function IconButton({
  size = "md",
  tone = "default",
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      className={cn(
        "flex items-center justify-center rounded-full transition-colors",
        "active:scale-95",
        size === "sm" ? "h-9 w-9" : "h-10 w-10",
        tone === "tinted"
          ? "bg-white/[0.06] text-white/80 hover:bg-white/[0.1] hover:text-white"
          : "text-white/80 hover:text-white",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/**
 * ActionTile — the Home action row affordance.
 * Mint-tinted circle + label below. Used for Send/Request/Scan/Top up.
 * 56px circle, label 12px below.
 */
interface ActionTileProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
}

export function ActionTile({ icon, label, onClick, className }: ActionTileProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 transition-transform active:scale-95",
        className
      )}
    >
      <span className="affordance flex h-14 w-14 items-center justify-center rounded-full text-mint-glow">
        {icon}
      </span>
      <span className="t-sm font-semibold text-white/85">{label}</span>
    </button>
  );
}

/**
 * ListRow — universal settings/list row.
 * Icon | label | optional value | optional chevron.
 */
import { ChevronRight } from "@/components/icons";

interface ListRowProps {
  icon?: React.ReactNode;
  label: string;
  description?: string;
  value?: string;
  onClick?: () => void;
  showChevron?: boolean;
  destructive?: boolean;
  className?: string;
}

export function ListRow({
  icon,
  label,
  description,
  value,
  onClick,
  showChevron = false,
  destructive = false,
  className,
}: ListRowProps) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3.5 w-full text-left",
        onClick && "row-tap",
        className
      )}
    >
      {icon && (
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full shrink-0",
            "affordance",
            destructive && "!bg-danger/8 !border-danger/15 text-danger"
          )}
        >
          <span className={destructive ? "text-danger" : "text-mint-glow"}>{icon}</span>
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span
          className={cn(
            "block t-base font-semibold truncate",
            destructive ? "text-danger" : "text-white"
          )}
        >
          {label}
        </span>
        {description && (
          <span className="block t-sm text-white/55 truncate mt-0.5">
            {description}
          </span>
        )}
      </span>
      {value && (
        <span className="t-sm text-white/55 tabular shrink-0">{value}</span>
      )}
      {showChevron && (
        <ChevronRight size="sm" className="text-white/30 shrink-0" />
      )}
    </Tag>
  );
}

/**
 * Card — surface container for grouped content.
 * Used for receipt rows, settings sections, etc.
 */
export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("surface-1 rounded-card overflow-hidden", className)}>
      {children}
    </div>
  );
}

/**
 * Divider line for inside Cards
 */
export function Divider() {
  return <div className="h-px bg-white/[0.05]" />;
}
