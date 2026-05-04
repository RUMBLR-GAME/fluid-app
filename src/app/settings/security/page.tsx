"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Fingerprint, Key, Smartphone, ChevronRight } from "lucide-react";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";
import { PoweredBySolana } from "@/components/brand/Logos";

export default function SecurityPage() {
  const router = useRouter();
  const [biometric, setBiometric] = useState(true);
  const [autolock, setAutolock] = useState(true);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Security" onBack={() => router.push("/profile")} />

      <div className="px-6 pt-2">
        <h1 className="text-[28px] font-bold tracking-hero text-white">
          Keep it locked.
        </h1>
        <p className="mt-1 text-sm text-white/55">
          Your money. Your keys. Your call.
        </p>
      </div>

      <div className="mt-8 flex-1 space-y-8 px-6">
        <section>
          <Eyebrow className="mb-3 block">UNLOCK</Eyebrow>
          <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
            <li className="flex items-center gap-3 px-4 py-4">
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <Fingerprint size={18} className="text-mint-glow" />
              </div>
              <span className="flex-1 text-sm font-semibold text-white/85">
                Face ID / Touch ID
              </span>
              <Toggle on={biometric} onChange={setBiometric} />
            </li>
            <li className="flex items-center gap-3 border-t border-white/[0.05] px-4 py-4">
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <Lock size={18} className="text-mint-glow" />
              </div>
              <span className="flex-1 text-sm font-semibold text-white/85">
                Auto-lock when app closes
              </span>
              <Toggle on={autolock} onChange={setAutolock} />
            </li>
            <li className="flex items-center gap-3 border-t border-white/[0.05] px-4 py-4 hover:bg-white/[0.02]">
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <Key size={18} className="text-mint-glow" />
              </div>
              <button className="flex-1 text-left text-sm font-semibold text-white/85">
                Change PIN
              </button>
              <ChevronRight size={16} className="text-white/40" />
            </li>
          </ul>
        </section>

        <section>
          <Eyebrow className="mb-3 block">BACKUP</Eyebrow>
          <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
            <li className="flex items-center gap-3 px-4 py-4 hover:bg-white/[0.02]">
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <Key size={18} className="text-mint-glow" />
              </div>
              <button className="flex-1 text-left text-sm font-semibold text-white/85">
                Recovery phrase
              </button>
              <ChevronRight size={16} className="text-white/40" />
            </li>
            <li className="flex items-center gap-3 border-t border-white/[0.05] px-4 py-4 hover:bg-white/[0.02]">
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <Smartphone size={18} className="text-mint-glow" />
              </div>
              <button className="flex-1 text-left text-sm font-semibold text-white/85">
                Active sessions
              </button>
              <ChevronRight size={16} className="text-white/40" />
            </li>
          </ul>
        </section>
      </div>

      <div className="pb-6 pt-8">
        <PoweredBySolana />
      </div>
    </main>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      role="switch"
      aria-checked={on}
      className={
        on
          ? "relative h-7 w-12 rounded-full bg-mint transition-colors"
          : "relative h-7 w-12 rounded-full bg-white/[0.1] transition-colors"
      }
    >
      <span
        className={
          on
            ? "absolute left-1 top-1 h-5 w-5 translate-x-5 rounded-full bg-mint-ink transition-transform"
            : "absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform"
        }
      />
    </button>
  );
}
