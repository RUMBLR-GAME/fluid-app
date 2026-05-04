"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { X, AlertCircle } from "lucide-react";
import { Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui/atoms";

export default function DeclinedPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative flex h-[140px] w-[140px] items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-red-500/10" />
          <div className="absolute inset-2 rounded-full bg-red-500/15" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-500/30">
            <X size={36} strokeWidth={3} className="text-red-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <h1 className="text-[36px] font-bold tracking-hero text-white">
            Send declined.
          </h1>
          <p className="mt-3 max-w-[300px] text-sm text-white/65">
            Your transaction couldn&apos;t complete. Funds haven&apos;t left
            your account.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex items-start gap-3 rounded-2xl bg-white/[0.03] p-4"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-yellow-400" />
          <div>
            <Eyebrow className="block text-yellow-400/70">REASON</Eyebrow>
            <p className="mt-1 text-sm text-white/70">
              Recipient&apos;s wallet hasn&apos;t verified yet. They&apos;ll
              need to complete signup before you can send.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="px-6 pb-8">
        <div className="mb-2">
          <SecondaryCTA onClick={() => router.push("/help")}>
            Get help
          </SecondaryCTA>
        </div>
        <PrimaryCTA onClick={() => router.push("/home")}>Try again</PrimaryCTA>
      </div>
    </main>
  );
}
