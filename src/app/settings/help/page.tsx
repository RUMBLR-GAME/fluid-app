"use client";

import { useRouter } from "next/navigation";
import {
  ChevronRight,
  MessageCircle,
  Mail,
  BookOpen,
  Shield,
  Scale,
} from "lucide-react";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";

const HELP_SECTIONS = [
  {
    label: "GET HELP",
    rows: [
      { icon: MessageCircle, label: "Live chat", value: "Avg 2 min reply" },
      { icon: Mail, label: "Email us", value: "support@fluid.au" },
    ],
  },
  {
    label: "LEARN",
    rows: [
      { icon: BookOpen, label: "How Fluid works", value: "" },
      { icon: BookOpen, label: "Sending money", value: "" },
      { icon: BookOpen, label: "Earn yield", value: "" },
    ],
  },
  {
    label: "LEGAL",
    rows: [
      { icon: Shield, label: "Privacy policy", value: "" },
      { icon: Scale, label: "Terms of service", value: "" },
      { icon: Scale, label: "Compliance", value: "" },
    ],
  },
];

export default function HelpPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Help" onBack={() => router.push("/profile")} />

      <div className="px-6 pt-2">
        <h1 className="text-[28px] font-bold tracking-hero text-white">
          We&apos;ve got you.
        </h1>
        <p className="mt-1 text-sm text-white/55">Real humans. Aussie hours.</p>
      </div>

      <div className="mt-8 flex-1 space-y-6 px-6 pb-8">
        {HELP_SECTIONS.map((section) => (
          <section key={section.label}>
            <Eyebrow className="mb-3 block">{section.label}</Eyebrow>
            <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
              {section.rows.map(({ icon: Icon, label, value }, i) => (
                <li
                  key={label}
                  className={
                    i > 0
                      ? "flex items-center gap-3 border-t border-white/[0.05] px-4 py-4 hover:bg-white/[0.02]"
                      : "flex items-center gap-3 px-4 py-4 hover:bg-white/[0.02]"
                  }
                >
                  <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                    <Icon size={18} className="text-mint-glow" />
                  </div>
                  <span className="flex-1 text-sm font-semibold text-white/85">
                    {label}
                  </span>
                  {value ? (
                    <span className="text-xs text-white/55">{value}</span>
                  ) : (
                    <ChevronRight size={16} className="text-white/40" />
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
