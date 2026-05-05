"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "@/components/icons";
import { useRouter } from "next/navigation";

/**
 * Universal screen container.
 *
 * Every screen in the app wraps content in <Screen>. It handles:
 *  - Status bar spacer (54px to clear iPhone notch area)
 *  - Optional Header
 *  - Consistent vertical layout (flex-col, full height)
 *  - Page enter animation
 *  - Optional bottom inset for tab bar (78px)
 */

interface ScreenProps {
  children: React.ReactNode;
  className?: string;
  withTabBar?: boolean;
  noStatusSpacer?: boolean;
}

export function Screen({
  children,
  className,
  withTabBar = false,
  noStatusSpacer = false,
}: ScreenProps) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex flex-col bg-ink flex-1",
        !withTabBar && "min-h-[100dvh]",
        className
      )}
    >
      {!noStatusSpacer && <div className="h-[54px] shrink-0" />}
      {children}
    </motion.main>
  );
}

/**
 * Universal screen header.
 *
 * Three-column layout: back button | title | optional right slot.
 * Title is always centred and 17px semibold.
 * Used on every non-tab screen.
 */
interface HeaderProps {
  title?: string;
  rightSlot?: React.ReactNode;
  onBack?: () => void;
  hideBack?: boolean;
  className?: string;
}

export function Header({
  title,
  rightSlot,
  onBack,
  hideBack = false,
  className,
}: HeaderProps) {
  const router = useRouter();
  const handleBack = onBack || (() => router.back());

  return (
    <header
      className={cn(
        "flex h-[52px] shrink-0 items-center justify-between px-2",
        className
      )}
    >
      <div className="flex w-10 items-center justify-start">
        {!hideBack && (
          <button
            onClick={handleBack}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 active:bg-white/[0.04] active:text-white transition-colors"
          >
            <ChevronLeft size="md" />
          </button>
        )}
      </div>
      <h1 className="t-lg flex-1 text-center text-white truncate px-2">
        {title}
      </h1>
      <div className="flex w-10 items-center justify-end">
        {rightSlot}
      </div>
    </header>
  );
}

/**
 * Standard horizontal padding for screen content.
 * Always 20px on the inside, never 16, never 24.
 */
export function ScreenContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("px-5", className)}>{children}</div>;
}
