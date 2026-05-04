"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ScanFace } from "lucide-react";
import { FluidWordmark } from "@/components/brand/Logos";
import { PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";

export default function LockPage() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);

  function handleUnlock() {
    if (scanning) return;
    setScanning(true);
    // Simulate Face ID confirmation
    setTimeout(() => router.push("/home"), 1100);
  }

  return (
    <main className="relative flex min-h-[100dvh] flex-col items-center justify-between bg-black px-8 py-16">
      {/* Ambient mint glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(102,205,131,0.10) 0%, rgba(102,205,131,0) 70%)",
        }}
      />

      {/* Top: Fluid logo */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-8"
      >
        <FluidWordmark className="h-10 w-auto text-white" />
      </motion.div>

      {/* Centre: Face ID indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <button
          onClick={handleUnlock}
          aria-label="Unlock with Face ID"
          className="relative flex h-[140px] w-[140px] items-center justify-center"
        >
          {/* Outer ring */}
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
          {/* Inner fill */}
          <div className="flex h-[100px] w-[100px] items-center justify-center rounded-2xl bg-mint/8">
            <ScanFace
              size={44}
              strokeWidth={1.5}
              className={scanning ? "text-mint" : "text-mint-glow"}
            />
          </div>
        </button>

        <p className="mt-8 text-base font-semibold text-white/85">
          {scanning ? "Looking…" : "Tap to unlock"}
        </p>
        <p className="mt-1 text-sm text-white/55">
          {scanning ? "Hold still" : "Use Face ID to continue"}
        </p>
      </motion.div>

      {/* Bottom: alternative unlock */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 w-full max-w-xs"
      >
        <SecondaryCTA onClick={() => router.push("/home")}>
          Use PIN instead
        </SecondaryCTA>
      </motion.div>
    </main>
  );
}
