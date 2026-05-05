"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { Avatar, AmountDisplay, Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";
import { ArrowDownLeft } from "@/components/icons";

const SAMPLE = {
  sender: { name: "Marcus Tan", handle: "marcust" },
  amount: 47.5,
  note: "Thai dinner Tuesday",
  signature: "5kZx2vRtjVx9PqA3mYxNcFGw4HsLvKrU8jnBwKqZxYbT",
};

export default function MoneyReceivedPage() {
  const router = useRouter();
  return (
    <Screen>
      <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        {/* Circular ring with arrow */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-32 w-32 items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-mint/15" />
          <div className="absolute inset-2 rounded-full bg-mint/25" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-mint">
            <ArrowDownLeft size={28} className="text-mint-ink" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-7"
        >
          <Eyebrow>MONEY IN</Eyebrow>
          <h1 className="t-hero text-white mt-2">
            <span className="text-mint">+</span>
          </h1>
          <div className="mt-1">
            <AmountDisplay amount={SAMPLE.amount} size="lg" tone="mint" glow />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-7 flex flex-col items-center"
        >
          <Avatar name={SAMPLE.sender.name} size="md" />
          <p className="t-base text-white mt-2">from {SAMPLE.sender.name}</p>
          <p className="t-sm text-white/55 mt-0.5">{SAMPLE.note}</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="t-sm font-semibold text-mint-glow mt-7"
        >
          Settled in 0.4 seconds
        </motion.p>
      </div>

      <div className="px-5 pb-7 pt-4 space-y-2">
        <Button onClick={() => router.push("/home")}>View balance</Button>
        <Button variant="ghost" onClick={() => router.push("/home")}>
          Done
        </Button>
      </div>
    </Screen>
  );
}
