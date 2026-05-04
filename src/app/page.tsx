"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FluidWordmark } from "@/components/brand/Logos";
import { ParticleField } from "@/components/brand/Particle";
import { useApp } from "@/lib/store";

export default function SplashPage() {
  const router = useRouter();
  const isOnboarded = useApp((s) => s.isOnboarded);

  useEffect(() => {
    const t = setTimeout(() => {
      router.push(isOnboarded ? "/home" : "/welcome");
    }, 1400);
    return () => clearTimeout(t);
  }, [isOnboarded, router]);

  return (
    <main className="relative flex min-h-[100dvh] flex-col items-center justify-center bg-black">
      <ParticleField />

      {/* Ambient mint glow behind logo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(102,205,131,0.18) 0%, rgba(102,205,131,0) 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <FluidWordmark className="h-16 w-auto text-white" />
      </motion.div>
    </main>
  );
}
