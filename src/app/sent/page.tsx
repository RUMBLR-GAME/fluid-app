"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { ParticleField } from "@/components/brand/ParticleField";
import { AmountDisplay, Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";
import { Check } from "@/components/icons";
import { useApp } from "@/lib/store";
import { shortenSig } from "@/lib/utils";

function SentInner() {
  const router = useRouter();
  const params = useSearchParams();
  const txId = params.get("id");
  const { transactions, resetSendFlow } = useApp();
  const tx = transactions.find((t) => t.id === txId);

  useEffect(() => {
    if (!tx) router.replace("/home");
  }, [tx, router]);

  if (!tx) return null;

  return (
    <Screen noStatusSpacer>
      {/* Status bar spacer (we placed it manually for layout) */}
      <div className="h-[44px] shrink-0" />

      <div className="relative flex-1">
        <ParticleField />

        <div className="relative flex flex-col items-center justify-center h-full px-5 pb-32">
          {/* Success ring */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-32 w-32 items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full bg-mint/15" />
            <div className="absolute inset-2 rounded-full bg-mint/25" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-mint">
              <Check size={28} className="text-mint-ink" />
            </div>
          </motion.div>

          {/* Sent. */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-7 text-center"
          >
            <h1 className="t-hero">
              <span className="text-white">Sent</span>
              <span className="text-mint">.</span>
            </h1>
            <p className="t-sm font-semibold text-white/65 mt-2">
              Settled in 0.4 seconds
            </p>
          </motion.div>

          {/* Amount */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.5 }}
            className="mt-7 text-center"
          >
            <AmountDisplay amount={tx.amount} size="md" glow tone="mint" />
            <p className="t-sm text-white/55 mt-1">to {tx.counterparty.name}</p>
          </motion.div>

          {/* TX hash */}
          {tx.signature && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-9"
            >
              <Eyebrow tone="muted">TX · {shortenSig(tx.signature, 4)}</Eyebrow>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="px-5 pb-7">
        <div className="flex justify-center gap-6 mb-3 t-sm font-semibold">
          <button
            onClick={() => router.push(`/tx/${tx.id}`)}
            className="text-white/65 active:text-white"
          >
            View receipt
          </button>
          <button
            onClick={() => router.push(`/share?id=${tx.id}`)}
            className="text-white/65 active:text-white"
          >
            Share
          </button>
        </div>
        <Button
          onClick={() => {
            resetSendFlow();
            router.push("/home");
          }}
        >
          Done
        </Button>
      </div>
    </Screen>
  );
}

export default function SentPage() {
  return (
    <Suspense fallback={null}>
      <SentInner />
    </Suspense>
  );
}
