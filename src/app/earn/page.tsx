"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { ScreenHeader, Eyebrow, Counter, PrimaryCTA } from "@/components/ui/atoms";
import { PoweredBySolana } from "@/components/brand/Logos";
import { useApp } from "@/lib/store";
import { formatAUD } from "@/lib/utils";

export default function EarnPage() {
  const router = useRouter();
  const { user, balance } = useApp();

  // Mock projections (real: would compute from yield rate × balance × period)
  const monthlyProjected = (balance * (user.yieldRate / 100)) / 12;
  const annualProjected = balance * (user.yieldRate / 100);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Earn" onBack={() => router.back()} />

      {/* Hero rate */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center px-6 pt-4"
      >
        <Eyebrow>CURRENT RATE · P.A.</Eyebrow>
        <div className="mt-3 flex items-baseline">
          <Counter className="text-[80px] leading-none" glow>
            {user.yieldRate.toFixed(2)}
          </Counter>
          <Counter className="text-[40px] text-white/55">%</Counter>
        </div>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-mint/10 px-3 py-1.5">
          <TrendingUp size={14} className="text-mint-glow" />
          <span className="text-xs font-semibold text-mint-glow">
            Higher than every Aussie savings account
          </span>
        </div>
      </motion.div>

      {/* Earned to date */}
      <div className="mx-6 mt-10 rounded-2xl bg-white/[0.03] p-6">
        <Eyebrow className="block">EARNED SO FAR</Eyebrow>
        <Counter className="mt-3 block text-[36px]">
          {formatAUD(user.yieldEarned)}
        </Counter>
        <p className="mt-1 text-xs text-white/55">
          Since you started using Fluid · paid daily
        </p>
      </div>

      {/* Projections */}
      <div className="mx-6 mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/[0.03] p-4">
          <Eyebrow className="block">THIS MONTH</Eyebrow>
          <Counter className="mt-2 block text-[24px]">
            +{formatAUD(monthlyProjected)}
          </Counter>
          <p className="mt-1 text-xs text-white/55">Projected</p>
        </div>
        <div className="rounded-2xl bg-white/[0.03] p-4">
          <Eyebrow className="block">12 MONTHS</Eyebrow>
          <Counter className="mt-2 block text-[24px]">
            +{formatAUD(annualProjected)}
          </Counter>
          <p className="mt-1 text-xs text-white/55">At current rate</p>
        </div>
      </div>

      {/* How it works */}
      <div className="mx-6 mt-6 rounded-2xl bg-white/[0.03] p-6">
        <Eyebrow className="block">HOW IT WORKS</Eyebrow>
        <ul className="mt-4 space-y-3 text-sm text-white/70">
          <li className="flex gap-3">
            <span className="text-mint-glow">·</span>
            Your AUDD earns yield from short-dated Australian Treasury bills.
          </li>
          <li className="flex gap-3">
            <span className="text-mint-glow">·</span>
            Interest accrues every block. Paid out daily to your balance.
          </li>
          <li className="flex gap-3">
            <span className="text-mint-glow">·</span>
            Withdraw to AUD any time. No lock-up. No penalties.
          </li>
        </ul>
      </div>

      <div className="mt-auto px-6 pb-4 pt-8">
        <PrimaryCTA onClick={() => router.push("/topup")}>
          Add more to earn
        </PrimaryCTA>
      </div>

      <div className="pb-6">
        <PoweredBySolana />
      </div>
    </main>
  );
}
