"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow, Counter, Avatar } from "@/components/display";
import { Button, Card, Divider } from "@/components/actions";
import { Copy, Check, Gift } from "@/components/icons";
import { useApp } from "@/lib/store";
import { track } from "@/lib/analytics";

export default function ReferPage() {
  const { user } = useApp();
  const [copied, setCopied] = useState(false);
  const referralCode = user.handle.toUpperCase();
  const link = `fluid.au/r/${referralCode}`;

  function copyLink() {
    if (typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(link);
    track("refer_link_copied");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Screen>
      <Header title="Refer" />

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 mt-2 flex flex-col items-center text-center"
      >
        <div className="affordance flex h-16 w-16 items-center justify-center rounded-full">
          <Gift size="lg" className="text-mint-glow" />
        </div>
        <Eyebrow className="mt-5">FOR EVERY FRIEND</Eyebrow>
        <div className="flex items-baseline tabular mt-2">
          <Counter glow className="t-h1 text-mint">$</Counter>
          <Counter glow className="t-display text-mint">10</Counter>
        </div>
        <p className="t-base text-white/65 mt-2 max-w-[280px]">
          You both get $10 AUDD when they make their first transfer.
        </p>
      </motion.section>

      {/* Share link */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="px-5 mt-9"
      >
        <Eyebrow className="block mb-2.5 px-1">YOUR LINK</Eyebrow>
        <Card>
          <button
            onClick={copyLink}
            className="w-full flex items-center gap-3 px-4 py-3.5 row-tap"
          >
            <span className="affordance flex h-10 w-10 items-center justify-center rounded-full">
              {copied ? (
                <Check size="md" className="text-mint" />
              ) : (
                <Copy size="md" className="text-mint-glow" />
              )}
            </span>
            <span className="flex-1 min-w-0 text-left">
              <span className="block t-base text-white truncate font-mono">
                {link}
              </span>
              <span className="block t-sm text-white/55 mt-0.5">
                {copied ? "Copied!" : "Tap to copy"}
              </span>
            </span>
          </button>
        </Card>
      </motion.section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="px-5 mt-7 grid grid-cols-2 gap-2.5"
      >
        <div className="surface-1 rounded-card p-4">
          <div className="t-sm text-white/55">Friends joined</div>
          <Counter className="block t-h2 mt-1.5">3</Counter>
        </div>
        <div className="surface-1 rounded-card p-4">
          <div className="t-sm text-white/55">Earned</div>
          <Counter className="block t-h2 mt-1.5 text-mint-glow">$30</Counter>
        </div>
      </motion.section>

      {/* CTA */}
      <div className="mt-auto px-5 pb-7 pt-9">
        <Button onClick={copyLink}>{copied ? "Link copied" : "Share with a friend"}</Button>
      </div>
    </Screen>
  );
}
