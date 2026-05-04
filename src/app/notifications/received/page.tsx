"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";
import { ParticleField } from "@/components/brand/Particle";
import { Counter, Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";
import { getInitials } from "@/lib/mock/data";

export default function MoneyReceivedPage() {
  const router = useRouter();

  // Mock incoming — in production, this is a route triggered by a push notification
  const sender = { name: "Jess Kim", handle: "jess" };
  const amount = 18.5;
  const note = "Brunch ☕ split with 3";

  return (
    <main className="relative flex min-h-[100dvh] flex-col bg-black">
      <ParticleField />

      <div className="relative flex flex-1 flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-[140px] w-[140px] items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-mint/15" />
          <div className="absolute inset-2 rounded-full bg-mint/25" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-mint">
            <ArrowDownLeft size={36} strokeWidth={3} className="text-mint-ink" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <Eyebrow>YOU JUST GOT PAID</Eyebrow>
          <div className="mt-3 flex items-baseline justify-center">
            <Counter className="text-[40px] text-mint" glow>+</Counter>
            <Counter className="text-[40px] text-mint" glow>$</Counter>
            <Counter className="text-[80px] leading-none text-mint" glow>
              {Math.floor(amount)}
            </Counter>
            <Counter className="text-[40px] text-mint/60" glow>
              .{(amount % 1).toFixed(2).slice(2)}
            </Counter>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-8 flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/80">
            {getInitials(sender.name)}
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-white/90">
              from {sender.name}
            </div>
            <div className="text-xs text-white/55">{note}</div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 px-6 pb-8">
        <div className="mb-2">
          <SecondaryCTA onClick={() => router.push("/send")}>
            Send back
          </SecondaryCTA>
        </div>
        <PrimaryCTA onClick={() => router.push("/home")}>Got it</PrimaryCTA>
      </div>
    </main>
  );
}
