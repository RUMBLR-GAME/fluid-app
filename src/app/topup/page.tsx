"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ScreenHeader, Eyebrow, Counter, PrimaryCTA } from "@/components/ui/atoms";
import { ParticleField } from "@/components/brand/Particle";
import { useApp } from "@/lib/store";
import { formatAUD } from "@/lib/utils";

const PRESETS = [50, 100, 200, 500];

export default function TopUpPage() {
  const router = useRouter();
  const [amount, setAmount] = useState<number | null>(null);
  const [stage, setStage] = useState<"choose" | "success">("choose");
  const { transactions } = useApp();

  // Note: in production this would actually call the bank API and add an in-flight tx;
  // for the demo we just redirect home after a delay.

  function handleTopUp() {
    if (!amount) return;
    setStage("success");
    setTimeout(() => router.push("/home"), 1800);
  }

  if (stage === "success") {
    return (
      <main className="relative flex min-h-[100dvh] flex-col bg-black">
        <ParticleField />
        <div className="relative flex flex-1 flex-col items-center justify-center px-6">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <h1 className="text-[48px] font-bold tracking-hero text-white">
              Topped up.
            </h1>
            <Counter className="mt-4 block text-[36px]">
              {formatAUD(amount!)}
            </Counter>
            <p className="mt-2 text-sm text-white/55">Available now</p>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Top up" onBack={() => router.push("/home")} />

      <div className="flex flex-col items-center px-6 pt-4">
        <Eyebrow>FROM</Eyebrow>
        <p className="mt-2 text-base font-semibold text-white">
          CBA · ••••5184
        </p>
      </div>

      <div className="flex flex-col items-center px-6 pt-10">
        <Eyebrow>AMOUNT</Eyebrow>
        <div className="mt-3 flex items-baseline">
          <Counter className="text-[36px]">$</Counter>
          <Counter className="text-[64px] leading-none">
            {amount ?? 0}
          </Counter>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 px-6">
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => setAmount(p)}
            className={
              amount === p
                ? "rounded-xl bg-mint/15 px-4 py-4 text-base font-bold text-mint-glow ring-1 ring-mint/40"
                : "rounded-xl bg-white/[0.04] px-4 py-4 text-base font-bold text-white/85 hover:bg-white/[0.06]"
            }
          >
            ${p}
          </button>
        ))}
      </div>

      <div className="mt-auto px-6 pb-8">
        <PrimaryCTA disabled={!amount} onClick={handleTopUp}>
          {amount ? `Top up ${formatAUD(amount)}` : "Choose amount"}
        </PrimaryCTA>
      </div>
    </main>
  );
}
