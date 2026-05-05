"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  HomeTab,
  ActivityTab,
  EarnTab,
  ProfileTab,
} from "@/components/icons";

const TABS = [
  { href: "/home", label: "Home", icon: HomeTab },
  { href: "/activity", label: "Activity", icon: ActivityTab },
  { href: "/earn", label: "Earn", icon: EarnTab },
  { href: "/profile", label: "Profile", icon: ProfileTab },
] as const;

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className={cn(
        // sticky to bottom of the scroll container (.phone-frame on desktop, viewport on mobile)
        "sticky bottom-0 z-30 h-[78px] mt-auto",
        "flex items-stretch justify-around px-2 pb-3 pt-1",
        "border-t border-white/[0.06]",
        "bg-black/90 backdrop-blur-glass"
      )}
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = pathname?.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className="relative flex flex-1 flex-col items-center justify-center gap-1 transition-all active:scale-95"
          >
            <Icon
              size="md"
              filled={active}
              className={cn(
                "transition-colors",
                active ? "text-mint" : "text-white/40"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-[-0.005em] transition-colors",
                active ? "text-mint" : "text-white/40"
              )}
            >
              {label}
            </span>
            {active && (
              <motion.span
                layoutId="tab-indicator"
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-px h-px w-7 rounded-full bg-mint"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
