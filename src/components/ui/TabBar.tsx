"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Receipt, CreditCard, User } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/activity", label: "Activity", icon: Receipt },
  { href: "/card", label: "Card", icon: CreditCard },
  { href: "/profile", label: "Profile", icon: User },
];

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className="absolute inset-x-0 bottom-0 flex h-[78px] items-center justify-around border-t border-white/[0.06] bg-black/80 px-4 pb-3 backdrop-blur-glass"
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = pathname?.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center gap-1 transition-opacity",
              active ? "text-mint-glow" : "text-white/40 hover:text-white/70"
            )}
          >
            <Icon size={22} strokeWidth={active ? 2.4 : 2} />
            <span className="text-[10px] font-semibold tracking-tight">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
