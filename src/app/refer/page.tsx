"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Copy, MessageCircle, Mail, Share2 } from "lucide-react";
import { ScreenHeader, Eyebrow, Counter, ActionButton } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";

export default function ReferPage() {
  const router = useRouter();
  const { user } = useApp();
  const referralLink = `fluid.au/r/${user.handle}`;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Refer & earn" onBack={() => router.push("/profile")} />

      {/* Promo card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-6 mt-2 overflow-hidden rounded-3xl p-8 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(102,205,131,0.10) 0%, rgba(153,69,255,0.06) 100%)",
        }}
      >
        <Eyebrow>YOU EARN</Eyebrow>
        <Counter className="mt-3 block text-[80px] leading-none" glow>
          $10
        </Counter>
        <p className="mt-4 text-base font-normal text-white/70">
          AUDD when your friend joins
          <br />
          and sends their first payment.
        </p>
      </motion.div>

      {/* Referral link */}
      <div className="mx-6 mt-8 rounded-2xl bg-white/[0.03] p-4">
        <Eyebrow className="block">YOUR LINK</Eyebrow>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">
            {referralLink}
          </span>
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-mint/10 text-mint-glow hover:bg-mint/20">
            <Copy size={14} />
          </button>
        </div>
      </div>

      {/* Share methods */}
      <div className="mt-8 grid grid-cols-3 gap-2 px-6">
        <ActionButton icon={MessageCircle} label="Message" />
        <ActionButton icon={Mail} label="Email" />
        <ActionButton icon={Share2} label="Share" />
      </div>

      {/* Stats */}
      <div className="mx-6 mt-8 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/[0.03] p-4">
          <Eyebrow className="block">FRIENDS JOINED</Eyebrow>
          <Counter className="mt-2 block text-[28px]">3</Counter>
        </div>
        <div className="rounded-2xl bg-white/[0.03] p-4">
          <Eyebrow className="block">YOU&apos;VE EARNED</Eyebrow>
          <Counter className="mt-2 block text-[28px]">$30</Counter>
        </div>
      </div>

      {/* Fine print */}
      <div className="mt-auto px-6 pb-8 pt-8">
        <p className="text-center text-xs leading-relaxed text-white/40">
          Both you and your friend get $10 AUDD after their first send of $20+.
          Limit 50 referrals per account.
        </p>
      </div>
    </main>
  );
}
