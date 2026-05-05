"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/actions";
import { Eyebrow } from "@/components/display";
import { SolanaMark, FluidWordmark } from "@/components/brand/marks";
import { useApp } from "@/lib/store";

export default function WelcomePage() {
  const router = useRouter();
  const setOnboarded = useApp((s) => s.setOnboarded);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-ink overflow-hidden">
      {/* Ambient mint glow upper-right */}
      <div
        className="pointer-events-none absolute -right-1/4 -top-1/4 w-[80vw] h-[80vw] max-w-[700px] max-h-[700px]"
        style={{
          background:
            "radial-gradient(circle, rgba(102,205,131,0.10) 0%, rgba(102,205,131,0) 60%)",
          filter: "blur(20px)",
        }}
      />

      {/* Top — logo */}
      <motion.div
        className="relative z-10 flex h-[44px] items-center px-5 mt-[44px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <FluidWordmark className="h-6 w-auto text-white" />
      </motion.div>

      {/* Hero block */}
      <div className="relative z-10 flex flex-1 flex-col px-5 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="t-hero text-white">
            Send AUD.<br />
            <span className="text-mint">Anywhere.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="t-base mt-5 max-w-[300px] text-white/60"
        >
          Free, instant Australian dollars. Settled in seconds on Solana. Built in Queensland.
        </motion.p>

        {/* Solana attribution pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 inline-flex items-center gap-2 self-start rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1.5"
        >
          <SolanaMark className="h-2.5 w-3" />
          <Eyebrow tone="muted" className="text-white/55">AFSL-issued AUDD · Australian-regulated</Eyebrow>
        </motion.div>
      </div>

      {/* Bottom CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 px-5 pb-10 space-y-2"
      >
        <Button
          onClick={() => {
            setOnboarded(true);
            router.push("/onboarding/phone");
          }}
        >
          Get started
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setOnboarded(true);
            router.push("/home");
          }}
        >
          I already have an account
        </Button>
      </motion.div>
    </main>
  );
}
