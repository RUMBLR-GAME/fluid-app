"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PrimaryCTA } from "@/components/ui/atoms";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-black px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <h1 className="text-[72px] font-bold tracking-hero leading-[0.95] text-white">
          404
        </h1>
        <p className="mt-3 text-base text-white/65">
          That page hasn&apos;t been built yet.
          <br />
          Or it never existed. Hard to say.
        </p>
      </motion.div>

      <div className="mt-12 w-full max-w-xs">
        <Link href="/home">
          <PrimaryCTA>Back to Fluid</PrimaryCTA>
        </Link>
      </div>
    </main>
  );
}
