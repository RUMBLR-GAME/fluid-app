"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { WifiOff } from "lucide-react";
import { Eyebrow, PrimaryCTA } from "@/components/ui/atoms";

export default function NetworkErrorPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative flex h-[140px] w-[140px] items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-white/[0.04]" />
          <div className="absolute inset-2 rounded-full bg-white/[0.06]" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/[0.08]">
            <WifiOff size={32} strokeWidth={2} className="text-white/70" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <Eyebrow>NO CONNECTION</Eyebrow>
          <h1 className="mt-3 text-[36px] font-bold tracking-hero leading-[0.95] text-white">
            Can&apos;t reach Solana.
          </h1>
          <p className="mt-3 max-w-[300px] text-sm text-white/65">
            Your money is safe — it&apos;s on-chain. We just can&apos;t see it
            right now.
          </p>
        </motion.div>
      </div>

      <div className="px-6 pb-8">
        <PrimaryCTA onClick={() => router.refresh()}>Try again</PrimaryCTA>
      </div>
    </main>
  );
}
