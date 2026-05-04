"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ParticleField } from "@/components/brand/Particle";
import { Eyebrow, PrimaryCTA } from "@/components/ui/atoms";

export default function AllSetPage() {
  const router = useRouter();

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
            <Check size={36} strokeWidth={3} className="text-mint-ink" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <h1 className="text-[48px] font-bold tracking-hero leading-[0.95]">
            <span className="text-white">All set</span>
            <span className="text-mint">.</span>
          </h1>
          <p className="mt-3 max-w-[280px] text-sm text-white/65">
            Your Fluid is ready. Send AUD to anyone, anywhere — instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12"
        >
          <Eyebrow>WELCOME TO FLUID</Eyebrow>
        </motion.div>
      </div>

      <div className="relative z-10 px-6 pb-8">
        <PrimaryCTA onClick={() => router.push("/home")}>
          Open Fluid
        </PrimaryCTA>
      </div>
    </main>
  );
}
