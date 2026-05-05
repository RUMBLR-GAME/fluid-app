"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { useApp } from "@/lib/store";
import { Eyebrow, AmountDisplay } from "@/components/display";
import { Card, Divider } from "@/components/actions";
import { PoweredBySolana, SolanaMark } from "@/components/brand/marks";
import { track } from "@/lib/analytics";
import { formatAUD } from "@/lib/utils";

/**
 * Earn tab — Fluid's USP.
 *
 * The live ticker is the hero. It increments by ~$balance × rate / seconds_in_year
 * every animation frame, giving the visceral feeling that money is earning RIGHT NOW.
 * No other neobank does this — Up shows monthly summaries, Cash App doesn't pay yield,
 * Revolut buries the rate. We put it front and centre.
 */

const SECONDS_IN_YEAR = 365 * 24 * 60 * 60;

export default function EarnPage() {
  const { balance, user } = useApp();
  const rate = user.yieldRate;

  // Per-second yield for animation
  const perSecond = (balance * (rate / 100)) / SECONDS_IN_YEAR;

  // Earnings since the user "joined" — for demo, pretend they joined 47 days ago
  // In production this comes from the backend
  const ASSUMED_DAYS_HELD = 47;
  const ASSUMED_HOURS_TODAY = (() => {
    const now = new Date();
    return now.getHours() + now.getMinutes() / 60;
  })();

  const [totalEarned, setTotalEarned] = useState(() => {
    return (balance * (rate / 100)) * (ASSUMED_DAYS_HELD / 365);
  });
  const [todayEarned, setTodayEarned] = useState(() => {
    return (balance * (rate / 100)) * (ASSUMED_HOURS_TODAY / 24 / 365);
  });

  // Track view
  useEffect(() => {
    track("earn_viewed");
  }, []);

  // Live ticker — increment every animation frame
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    function tick(now: number) {
      if (lastRef.current === null) {
        lastRef.current = now;
      }
      const delta = (now - lastRef.current) / 1000; // seconds
      lastRef.current = now;
      const inc = perSecond * delta;
      setTotalEarned((v) => v + inc);
      setTodayEarned((v) => v + inc);
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastRef.current = null;
    };
  }, [perSecond]);

  const projections = [
    { label: "Today so far", amount: todayEarned, live: true },
    { label: "This year", amount: balance * (rate / 100) },
  ];

  return (
    <Screen withTabBar>
      {/* Header */}
      <header className="flex h-12 shrink-0 items-center justify-center px-5 mt-1">
        <h1 className="t-lg text-white">Earn</h1>
      </header>

      {/* Hero — live counter */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 mt-12 flex flex-col items-center text-center"
      >
        <Eyebrow>EARNED SO FAR</Eyebrow>

        {/* Big live ticker — fixed-precision so the digits stay still and only the cents tick */}
        <div className="mt-3 relative">
          <LiveTicker amount={totalEarned} />
        </div>

        {/* Rate badge below */}
        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-3.5 py-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
          </span>
          <span className="t-sm font-semibold text-white">
            {rate.toFixed(2)}% p.a. · live
          </span>
        </div>
      </motion.section>

      {/* Today + projection */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12 }}
        className="px-5 mt-12"
      >
        <Card>
          {projections.map((p, i) => (
            <div key={p.label}>
              <div className="flex items-center justify-between px-4 py-4">
                <div>
                  <div className="t-sm text-white/55">{p.label}</div>
                  {p.live && (
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="h-1 w-1 rounded-full bg-mint animate-pulse" />
                      <span className="t-eyebrow text-mint-glow">LIVE</span>
                    </div>
                  )}
                </div>
                <span className="t-h3 tabular text-mint-glow">
                  +{p.live ? formatLiveAmount(p.amount) : formatAUD(p.amount)}
                </span>
              </div>
              {i < projections.length - 1 && <Divider />}
            </div>
          ))}
        </Card>
      </motion.section>

      {/* How it works */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.24 }}
        className="px-5 mt-9"
      >
        <Eyebrow className="block mb-3 px-1">HOW IT WORKS</Eyebrow>
        <Card>
          <Reassurance
            title="Yield generated on-chain"
            body="Your AUDD earns through institutional-grade DeFi protocols on Solana."
          />
          <Divider />
          <Reassurance
            title="No lock-up. Spend any time."
            body="Send, top up, or withdraw whenever. Your money isn't trapped."
          />
          <Divider />
          <Reassurance
            title="Paid daily, compounds automatically"
            body="Interest accrues every block and lands in your balance every 24 hours."
          />
        </Card>
      </motion.section>

      {/* Powered by Solana */}
      <div className="mt-auto pt-12 pb-6 flex justify-center">
        <PoweredBySolana />
      </div>
    </Screen>
  );
}

/** Live ticker — fixed-width display where last 4 digits change rapidly */
function LiveTicker({ amount }: { amount: number }) {
  const dollars = Math.floor(amount);
  // 4 decimal places to feel like real-time accumulation
  const fractional = ((amount % 1) * 10000).toFixed(0).padStart(4, "0");

  return (
    <div className="inline-flex items-baseline tabular font-semibold text-mint glow-counter">
      <span className="t-h2 mt-2">$</span>
      <span className="t-display">{dollars.toLocaleString("en-AU")}</span>
      <span className="t-h2 opacity-70">.{fractional.slice(0, 2)}</span>
      <span className="t-h3 opacity-40">{fractional.slice(2, 4)}</span>
    </div>
  );
}

/** Reassurance row */
function Reassurance({ title, body }: { title: string; body: string }) {
  return (
    <div className="px-4 py-4">
      <div className="t-base font-semibold text-white">{title}</div>
      <div className="t-sm text-white/55 mt-1">{body}</div>
    </div>
  );
}

function formatLiveAmount(amount: number): string {
  // Show 4 decimal places for liveness
  return `$${amount.toFixed(4)}`;
}
