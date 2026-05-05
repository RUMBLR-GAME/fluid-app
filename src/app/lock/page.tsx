"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/actions";
import { ScanFace } from "@/components/icons";
import { FluidWordmark } from "@/components/brand/marks";

export default function LockPage() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);

  function handleUnlock() {
    if (scanning) return;
    setScanning(true);
    setTimeout(() => router.push("/home"), 1100);
  }

  return (
    <Screen noStatusSpacer className="overflow-hidden">
      {/* Ambient mint glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(102,205,131,0.10) 0%, rgba(102,205,131,0) 60%)",
          filter: "blur(20px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-between flex-1 px-8 pt-20 pb-12">
        {/* Top — wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <FluidWordmark className="h-8 w-auto text-white" />
        </motion.div>

        {/* Centre — Face ID */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <button
            onClick={handleUnlock}
            aria-label="Unlock with Face ID"
            className="relative flex h-32 w-32 items-center justify-center"
          >
            <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-mint/40"
              animate={
                scanning
                  ? { scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }
                  : { scale: 1, opacity: 0.4 }
              }
              transition={
                scanning
                  ? { duration: 1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.3 }
              }
            />
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-mint/[0.08]">
              <ScanFace
                size={40}
                className={scanning ? "text-mint" : "text-mint-glow"}
              />
            </div>
          </button>

          <p className="mt-7 t-lg text-white">
            {scanning ? "Looking…" : "Tap to unlock"}
          </p>
          <p className="mt-1 t-sm text-white/55">
            {scanning ? "Hold still" : "Use Face ID to continue"}
          </p>
        </motion.div>

        {/* Bottom — alternative */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-[260px]"
        >
          <Button variant="ghost" onClick={() => router.push("/home")}>
            Use PIN instead
          </Button>
        </motion.div>
      </div>
    </Screen>
  );
}
