"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Card, Divider } from "@/components/actions";
import { CardTab, Smartphone, Repeat, Split as SplitIcon, Bell, Check } from "@/components/icons";
import { cn } from "@/lib/utils";

interface UpcomingItem {
  icon: React.ReactNode;
  label: string;
  description: string;
  eta: string;
}

const ITEMS: UpcomingItem[] = [
  {
    icon: <CardTab size="md" />,
    label: "Fluid Card",
    description: "Spend AUDD anywhere. Apple Pay & Google Pay.",
    eta: "Q3 2026",
  },
  {
    icon: <Smartphone size="md" />,
    label: "International transfers",
    description: "Send AUD to USD, EUR, GBP, JPY. Real mid-market rates.",
    eta: "Q4 2026",
  },
  {
    icon: <SplitIcon size="md" />,
    label: "Bill splitting",
    description: "Split a bill between friends in one tap.",
    eta: "Soon",
  },
  {
    icon: <Repeat size="md" />,
    label: "Scheduled payments",
    description: "Rent, subs, allowances. Set and forget.",
    eta: "Soon",
  },
];

export default function ComingSoonPage() {
  const [notified, setNotified] = useState<string[]>([]);

  function toggle(label: string) {
    setNotified((s) =>
      s.includes(label) ? s.filter((x) => x !== label) : [...s, label]
    );
  }

  return (
    <Screen>
      <Header title="Coming soon" />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-5 mt-1"
      >
        <h1 className="t-h1 text-white">What&apos;s next.</h1>
        <p className="t-base text-white/65 mt-3 max-w-[320px]">
          We&apos;re shipping fast. Tap the bell to get notified when each
          launches.
        </p>
      </motion.div>

      <div className="px-5 mt-9">
        <Eyebrow className="block mb-3 px-1">ROADMAP</Eyebrow>
        <Card>
          {ITEMS.map((item, i) => {
            const isNotified = notified.includes(item.label);
            return (
              <div key={item.label}>
                <div className="flex items-center gap-3 px-4 py-4">
                  <span className="affordance flex h-10 w-10 items-center justify-center rounded-full text-mint-glow shrink-0">
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="t-base font-semibold text-white">
                        {item.label}
                      </span>
                      <span className="t-eyebrow text-white/40">
                        {item.eta}
                      </span>
                    </div>
                    <div className="t-sm text-white/55 mt-0.5">
                      {item.description}
                    </div>
                  </div>
                  <button
                    onClick={() => toggle(item.label)}
                    aria-label={
                      isNotified
                        ? `Stop notifications for ${item.label}`
                        : `Notify me when ${item.label} launches`
                    }
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full transition-colors shrink-0",
                      isNotified
                        ? "bg-mint text-mint-ink"
                        : "bg-white/[0.06] text-white/55 active:bg-white/[0.1]"
                    )}
                  >
                    {isNotified ? <Check size="sm" /> : <Bell size="sm" />}
                  </button>
                </div>
                {i < ITEMS.length - 1 && <Divider />}
              </div>
            );
          })}
        </Card>

        <p className="t-sm text-white/45 mt-5 px-1">
          Have a feature you want? Tell us — gray@block9.co
        </p>
      </div>
    </Screen>
  );
}
