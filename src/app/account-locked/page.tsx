"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/actions";
import { Eyebrow } from "@/components/display";
import { ShieldAlert } from "@/components/icons";

export default function AccountLockedPage() {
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
          <div className="absolute inset-0 rounded-full bg-warning/8" />
          <div className="absolute inset-2 rounded-full bg-warning/12" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-warning/25">
            <ShieldAlert size="lg" className="text-warning" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <Eyebrow tone="warning">ACCOUNT PAUSED</Eyebrow>
          <h1 className="t-h1 text-white mt-3">We&apos;ve hit pause.</h1>
          <p className="t-base text-white/65 mt-3 max-w-[300px]">
            Suspicious activity on your account. We&apos;ve frozen things while
            we sort it out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 w-full max-w-[300px] space-y-2 surface-1 rounded-card p-4 t-sm text-white/70"
        >
          <p>· Funds are safe. No transactions went through.</p>
          <p>· Verify your identity to continue.</p>
          <p>· Real people, Aussie hours, usually 5 minutes.</p>
        </motion.div>
      </div>

      <div className="px-5 pb-7 pt-4 space-y-2">
        <Button onClick={() => router.push("/settings/help")}>Talk to a human</Button>
        <Button variant="ghost" onClick={() => router.push("/settings/help")}>
          Email us instead
        </Button>
      </div>
    </Screen>
  );
}
