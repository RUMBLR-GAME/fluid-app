"use client";

import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";

const BANKS = [
  { name: "CommBank", short: "CBA" },
  { name: "ANZ", short: "ANZ" },
  { name: "NAB", short: "NAB" },
  { name: "Westpac", short: "WBC" },
  { name: "ING", short: "ING" },
  { name: "Macquarie", short: "MQG" },
];

export default function BankPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Link a bank" />

      <div className="flex-1 px-6 pt-4">
        <Eyebrow>FUND YOUR FLUID</Eyebrow>
        <h1 className="mt-2 text-[28px] font-bold tracking-hero text-white">
          Pick your bank.
        </h1>
        <p className="mt-2 text-sm text-white/55">
          We use Open Banking. Your credentials never touch us.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {BANKS.map((b) => (
            <button
              key={b.short}
              onClick={() => router.push("/onboarding/all-set")}
              className="flex h-[88px] flex-col items-start justify-between rounded-xl bg-white/[0.04] p-4 text-left transition-colors hover:bg-white/[0.06]"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-mint/10 text-xs font-bold text-mint-glow">
                {b.short}
              </div>
              <span className="text-sm font-semibold text-white/85">
                {b.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 pb-8">
        <SecondaryCTA onClick={() => router.push("/onboarding/all-set")}>
          Skip for now
        </SecondaryCTA>
      </div>
    </main>
  );
}
