"use client";

import Link from "next/link";
import {
  ChevronRight,
  User,
  Bell,
  Shield,
  FileText,
  HelpCircle,
  LogOut,
  TrendingUp,
  Users,
  Repeat,
  Gift,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { Eyebrow } from "@/components/ui/atoms";
import { PoweredBySolana } from "@/components/brand/Logos";

const SECTIONS: Array<{
  label: string;
  rows: Array<{
    icon: React.ComponentType<{ size?: number | string; className?: string }>;
    label: string;
    href: string;
    valueLabel?: string;
  }>;
}> = [
  {
    label: "FEATURES",
    rows: [
      { icon: TrendingUp, label: "Earn", href: "/earn", valueLabel: "4.20% p.a." },
      { icon: Users, label: "Split a bill", href: "/split" },
      { icon: Repeat, label: "Scheduled payments", href: "/scheduled" },
      { icon: Gift, label: "Refer & earn $10", href: "/refer" },
    ],
  },
  {
    label: "ACCOUNT",
    rows: [
      { icon: User, label: "Personal details", href: "/settings/account" },
      { icon: Shield, label: "Security", href: "/settings/security" },
    ],
  },
  {
    label: "PREFERENCES",
    rows: [
      { icon: Bell, label: "Notifications", href: "/settings/notifications" },
      { icon: FileText, label: "Tax & statements", href: "/tax" },
    ],
  },
  {
    label: "SUPPORT",
    rows: [
      { icon: HelpCircle, label: "Help & contact", href: "/settings/help" },
      { icon: LogOut, label: "Sign out", href: "#" },
    ],
  },
];

export default function ProfilePage() {
  const { user } = useApp();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />

      {/* Profile header */}
      <div className="flex flex-col items-center px-6 pt-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-mint/10 text-mint-glow ring-1 ring-mint/20">
          <span className="text-2xl font-bold">{user.initials}</span>
        </div>
        <h1 className="mt-4 text-[28px] font-bold tracking-hero text-white">
          {user.name}
        </h1>
        <p className="text-sm text-white/55">@{user.handle}</p>
      </div>

      {/* Sections */}
      <div className="mt-10 flex-1 space-y-8 px-6">
        {SECTIONS.map((section) => (
          <div key={section.label}>
            <Eyebrow className="mb-3 block">{section.label}</Eyebrow>
            <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
              {section.rows.map(({ icon: Icon, label, href, valueLabel }, i) => (
                <li key={label}>
                  <Link
                    href={href}
                    className={
                      i > 0
                        ? "flex items-center gap-3 border-t border-white/[0.05] px-4 py-4 transition-colors hover:bg-white/[0.02]"
                        : "flex items-center gap-3 px-4 py-4 transition-colors hover:bg-white/[0.02]"
                    }
                  >
                    <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                      <Icon size={18} className="text-mint-glow" />
                    </div>
                    <span className="flex-1 text-sm font-semibold text-white/85">
                      {label}
                    </span>
                    {valueLabel && (
                      <span className="text-xs font-semibold text-mint-glow">
                        {valueLabel}
                      </span>
                    )}
                    <ChevronRight size={16} className="text-white/40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Powered by Solana footer */}
      <div className="pb-6 pt-10">
        <PoweredBySolana />
      </div>
    </main>
  );
}
