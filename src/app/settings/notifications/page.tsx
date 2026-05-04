"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";

const NOTIF_GROUPS = [
  {
    label: "PAYMENTS",
    items: [
      { id: "n1", label: "Money received", on: true },
      { id: "n2", label: "Payment sent", on: true },
      { id: "n3", label: "Payment requests", on: true },
    ],
  },
  {
    label: "SECURITY",
    items: [
      { id: "n4", label: "New device sign-in", on: true },
      { id: "n5", label: "Suspicious activity", on: true },
    ],
  },
  {
    label: "OPTIONAL",
    items: [
      { id: "n6", label: "Yield earnings (daily)", on: false },
      { id: "n7", label: "Weekly summary", on: true },
      { id: "n8", label: "Tips & feature updates", on: false },
    ],
  },
];

export default function NotificationsPage() {
  const router = useRouter();
  const [state, setState] = useState(() => {
    const init: Record<string, boolean> = {};
    for (const g of NOTIF_GROUPS) for (const i of g.items) init[i.id] = i.on;
    return init;
  });

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Notifications" onBack={() => router.push("/profile")} />

      <div className="px-6 pt-2">
        <h1 className="text-[28px] font-bold tracking-hero text-white">
          What you hear from us
        </h1>
      </div>

      <div className="mt-8 flex-1 space-y-6 px-6 pb-8">
        {NOTIF_GROUPS.map((g) => (
          <section key={g.label}>
            <Eyebrow className="mb-3 block">{g.label}</Eyebrow>
            <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
              {g.items.map((item, i) => (
                <li
                  key={item.id}
                  className={
                    i > 0
                      ? "flex items-center justify-between border-t border-white/[0.05] px-4 py-4"
                      : "flex items-center justify-between px-4 py-4"
                  }
                >
                  <span className="text-sm font-semibold text-white/85">
                    {item.label}
                  </span>
                  <button
                    onClick={() =>
                      setState({ ...state, [item.id]: !state[item.id] })
                    }
                    role="switch"
                    aria-checked={state[item.id]}
                    className={
                      state[item.id]
                        ? "relative h-7 w-12 rounded-full bg-mint transition-colors"
                        : "relative h-7 w-12 rounded-full bg-white/[0.1] transition-colors"
                    }
                  >
                    <span
                      className={
                        state[item.id]
                          ? "absolute left-1 top-1 h-5 w-5 translate-x-5 rounded-full bg-mint-ink transition-transform"
                          : "absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform"
                      }
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
