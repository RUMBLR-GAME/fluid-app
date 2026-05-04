"use client";

import { useRouter } from "next/navigation";
import { Plus, Calendar, Repeat } from "lucide-react";
import { ScreenHeader, Eyebrow, ActionButton } from "@/components/ui/atoms";
import { formatAUD } from "@/lib/utils";

interface ScheduledPayment {
  id: string;
  to: string;
  amount: number;
  frequency: "weekly" | "fortnightly" | "monthly";
  nextDate: Date;
  active: boolean;
}

const SCHEDULED: ScheduledPayment[] = [
  {
    id: "s1",
    to: "Rent · Hannah's Lease",
    amount: 685,
    frequency: "weekly",
    nextDate: new Date(Date.now() + 86400000 * 3),
    active: true,
  },
  {
    id: "s2",
    to: "Mum",
    amount: 200,
    frequency: "monthly",
    nextDate: new Date(Date.now() + 86400000 * 12),
    active: true,
  },
  {
    id: "s3",
    to: "Marcus · Gym share",
    amount: 45,
    frequency: "fortnightly",
    nextDate: new Date(Date.now() + 86400000 * 7),
    active: true,
  },
  {
    id: "s4",
    to: "Spotify",
    amount: 14.99,
    frequency: "monthly",
    nextDate: new Date(Date.now() + 86400000 * 21),
    active: true,
  },
];

const FREQ_LABEL: Record<ScheduledPayment["frequency"], string> = {
  weekly: "Weekly",
  fortnightly: "Fortnightly",
  monthly: "Monthly",
};

export default function ScheduledPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader
        title="Scheduled"
        onBack={() => router.back()}
        rightSlot={
          <button className="text-mint-glow hover:text-mint">
            <Plus size={20} />
          </button>
        }
      />

      <div className="px-6 pt-2">
        <h1 className="text-[28px] font-bold tracking-hero text-white">
          Recurring payments
        </h1>
        <p className="mt-1 text-sm text-white/55">
          Set it once. Runs forever. No bank approvals.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 px-6">
        <ActionButton icon={Calendar} label="New schedule" />
        <ActionButton icon={Repeat} label="Templates" />
      </div>

      <div className="mt-8 flex-1 px-6 pb-8">
        <Eyebrow className="mb-3 block">ACTIVE · {SCHEDULED.length}</Eyebrow>
        <ul className="flex flex-col gap-2">
          {SCHEDULED.map((p) => (
            <li
              key={p.id}
              className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-4"
            >
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <Repeat size={18} className="text-mint-glow" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white/90">
                  {p.to}
                </div>
                <div className="truncate text-xs text-white/55">
                  {FREQ_LABEL[p.frequency]} · Next{" "}
                  {p.nextDate.toLocaleDateString("en-AU", {
                    day: "numeric",
                    month: "short",
                  })}
                </div>
              </div>
              <div className="text-sm font-bold tabular -tracking-[0.02em] text-white">
                {formatAUD(p.amount)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
