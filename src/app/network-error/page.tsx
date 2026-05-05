"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/actions";
import { Eyebrow } from "@/components/display";
import { WifiOff } from "@/components/icons";

export default function NetworkErrorPage() {
  const router = useRouter();
  return (
    <Screen>
      <div className="flex flex-1 flex-col items-center justify-center px-5">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative flex h-32 w-32 items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-white/[0.04]" />
          <div className="absolute inset-2 rounded-full bg-white/[0.06]" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/[0.08]">
            <WifiOff size="lg" className="text-white/70" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <Eyebrow tone="muted">NO CONNECTION</Eyebrow>
          <h1 className="t-h1 text-white mt-3">Can&apos;t reach Solana.</h1>
          <p className="t-base text-white/65 mt-3 max-w-[300px]">
            Your money is safe — it&apos;s on-chain. We just can&apos;t see it
            right now.
          </p>
        </motion.div>
      </div>

      <div className="px-5 pb-7 pt-4">
        <Button onClick={() => router.refresh()}>Try again</Button>
      </div>
    </Screen>
  );
}
