"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ParticleField } from "@/components/brand/Particle";
import { Counter, Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";
import { formatAUD, shortenSig } from "@/lib/utils";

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
    <main className="relative flex min-h-[100dvh] flex-col bg-black">
      <ParticleField />

      <div className="relative flex flex-1 flex-col items-center justify-center px-6">
        {/* Success ring */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-[140px] w-[140px] items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-mint/15" />
          <div className="absolute inset-2 rounded-full bg-mint/25" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-mint">
            <Check size={36} strokeWidth={3} className="text-mint-ink" />
          </div>
        </motion.div>

        {/* Sent. */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <h1 className="text-[48px] font-bold tracking-hero leading-[0.95]">
            <span className="text-white">Sent</span>
            <span className="text-mint">.</span>
          </h1>
          <p className="mt-2 text-sm font-semibold text-white/70">
            Settled in 0.4 seconds
          </p>
        </motion.div>

        {/* Amount + recipient */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <Counter className="text-[36px]">{formatAUD(tx.amount)}</Counter>
          <p className="mt-1 text-sm text-white/55">
            to {tx.counterparty.name}
          </p>
        </motion.div>

        {/* TX hash */}
        {tx.signature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12"
          >
            <Eyebrow className="text-mint-glow/55">
              TX · {shortenSig(tx.signature, 4)}
            </Eyebrow>
          </motion.div>
        )}
      </div>

      {/* Bottom CTAs */}
      <div className="relative z-10 px-6 pb-8">
        <div className="mb-2 flex justify-center gap-6 text-sm font-semibold text-white/70">
          <button onClick={() => router.push(`/tx/${tx.id}`)}>View receipt</button>
          <button onClick={() => router.push(`/share?id=${tx.id}`)}>Share</button>
        </div>
        <PrimaryCTA
          onClick={() => {
            resetSendFlow();
            router.push("/home");
          }}
        >
          Done
        </PrimaryCTA>
      </div>
    </main>
  );
}

export default function SentPage() {
  return (
    <Suspense fallback={null}>
      <SentInner />
    </Suspense>
  );
}
