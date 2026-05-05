"use client";

import { useState } from "react";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Card, Divider } from "@/components/actions";
import { cn } from "@/lib/utils";

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-7 w-12 rounded-full transition-colors",
        on ? "bg-mint" : "bg-white/15"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform shadow",
          on && "translate-x-5"
        )}
      />
    </button>
  );
}

interface Setting {
  label: string;
  description: string;
  initial: boolean;
}

const PAYMENTS: Setting[] = [
  { label: "Money received", description: "Push when someone sends you AUDD", initial: true },
  { label: "Money sent", description: "Push when a payment confirms", initial: true },
  { label: "Failed payments", description: "Push if a payment doesn't go through", initial: true },
  { label: "Card transactions", description: "Push for card spends", initial: true },
];

const ACCOUNT: Setting[] = [
  { label: "Security alerts", description: "Sign-in attempts, password changes", initial: true },
  { label: "Earn updates", description: "Weekly summary of yield earned", initial: false },
  { label: "Refer rewards", description: "When a friend joins via your link", initial: true },
];

const MARKETING: Setting[] = [
  { label: "Tips & guides", description: "Occasional product tips", initial: false },
  { label: "Promotional offers", description: "Refer bonuses, partner perks", initial: false },
];

function NotificationGroup({ title, settings }: { title: string; settings: Setting[] }) {
  const [state, setState] = useState(settings.map((s) => s.initial));
  return (
    <div className="px-5 mt-7">
      <Eyebrow className="block mb-2.5 px-1">{title}</Eyebrow>
      <Card>
        {settings.map((s, i) => (
          <div key={s.label}>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="flex-1 min-w-0">
                <div className="t-base text-white">{s.label}</div>
                <div className="t-sm text-white/55">{s.description}</div>
              </div>
              <Toggle
                on={state[i]}
                onChange={(v) => {
                  const next = [...state];
                  next[i] = v;
                  setState(next);
                }}
              />
            </div>
            {i < settings.length - 1 && <Divider />}
          </div>
        ))}
      </Card>
    </div>
  );
}

export default function NotificationsPage() {
  return (
    <Screen>
      <Header title="Notifications" />
      <div className="-mt-5">
        <NotificationGroup title="PAYMENTS" settings={PAYMENTS} />
        <NotificationGroup title="ACCOUNT" settings={ACCOUNT} />
        <NotificationGroup title="MARKETING" settings={MARKETING} />
      </div>
    </Screen>
  );
}
