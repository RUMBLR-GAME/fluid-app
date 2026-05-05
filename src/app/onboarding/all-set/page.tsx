"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { ParticleField } from "@/components/brand/ParticleField";
import { Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";
import { Check } from "@/components/icons";

export default function AllSetPage() {
  const router = useRouter();
  return (
    <Screen noStatusSpacer>
      <div className="h-[44px] shrink-0" />
      <div className="relative flex-1">
        <ParticleField />

        <div className="relative flex flex-col items-center justify-center h-full px-5 pb-32">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-32 w-32 items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full bg-mint/15" />
            <div className="absolute inset-2 rounded-full bg-mint/25" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-mint">
              <Check size={28} className="text-mint-ink" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-7 text-center"
          >
            <Eyebrow>YOU&apos;RE IN</Eyebrow>
            <h1 className="t-hero text-white mt-2">All set.</h1>
            <p className="t-base text-white/65 mt-3 max-w-[300px]">
              Your account is live. Send your first AUDD in seconds.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="px-5 pb-7">
        <Button onClick={() => router.push("/home")}>Open Fluid</Button>
      </div>
    </Screen>
  );
}
