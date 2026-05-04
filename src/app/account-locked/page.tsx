"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";

export default function AccountLockedPage() {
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
          <div className="absolute inset-0 rounded-full bg-yellow-500/8" />
          <div className="absolute inset-2 rounded-full bg-yellow-500/12" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500/25">
            <ShieldAlert size={36} strokeWidth={2.2} className="text-yellow-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <Eyebrow className="text-yellow-400/70">ACCOUNT PAUSED</Eyebrow>
          <h1 className="mt-3 text-[36px] font-bold tracking-hero leading-[0.95] text-white">
            We&apos;ve hit pause.
          </h1>
          <p className="mt-3 max-w-[300px] text-sm text-white/65">
            Suspicious activity on your account. We&apos;ve frozen things while
            we sort it out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 w-full max-w-xs space-y-2 rounded-2xl bg-white/[0.03] p-4 text-sm text-white/70"
        >
          <p>
            <span className="text-white/45">·</span> Funds are safe. No transactions
            went through.
          </p>
          <p>
            <span className="text-white/45">·</span> Verify your identity to
            continue.
          </p>
          <p>
            <span className="text-white/45">·</span> Real people, Aussie hours,
            usually 5 minutes.
          </p>
        </motion.div>
      </div>

      <div className="px-6 pb-8">
        <div className="mb-2">
          <SecondaryCTA onClick={() => router.push("/settings/help")}>
            Email us instead
          </SecondaryCTA>
        </div>
        <PrimaryCTA onClick={() => router.push("/settings/help")}>
          Talk to a human
        </PrimaryCTA>
      </div>
    </main>
  );
}
