"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ParticleField } from "@/components/brand/Particle";
import { SolanaMark } from "@/components/brand/Logos";
import { Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";

export default function WelcomePage() {
  const router = useRouter();
  const setOnboarded = useApp((s) => s.setOnboarded);

  return (
    <main className="relative flex min-h-[100dvh] flex-col bg-black">
      <ParticleField />

      <div className="relative flex flex-1 flex-col px-8 pt-24">
        {/* Hero — matches landing typography */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-[64px] leading-[0.95] tracking-hero text-white" style={{ fontWeight: 500 }}>
            Send AUD.
          </h1>
          <h1 className="text-[64px] leading-[0.95] tracking-hero text-mint" style={{ fontWeight: 500 }}>
            Anywhere.
          </h1>
        </motion.div>

        {/* Supporting copy */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-[16px] leading-[1.5] -tracking-[0.01em] text-white/65"
        >
          Free, instant payments built on Solana, settled in Australian dollars.
          Built in Queensland. Made for Australia.
        </motion.p>

        {/* Eyebrow with Solana mark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex items-center gap-2"
        >
          <SolanaMark className="h-3 w-3.5" />
          <Eyebrow>AUSTRALIAN-REGULATED · AFSL-ISSUED AUDD</Eyebrow>
        </motion.div>
      </div>

      {/* CTAs — pinned to bottom with safe area */}
      <div className="relative z-10 flex flex-col gap-2 px-8 pb-8 pt-6">
        <PrimaryCTA
          onClick={() => {
            setOnboarded(true);
            router.push("/onboarding/phone");
          }}
        >
          Get started
        </PrimaryCTA>
        <SecondaryCTA
          onClick={() => {
            setOnboarded(true);
            router.push("/home");
          }}
        >
          I already have an account
        </SecondaryCTA>
      </div>
    </main>
  );
}
