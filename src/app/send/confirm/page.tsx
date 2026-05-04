"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { ScreenHeader, Eyebrow, Counter } from "@/components/ui/atoms";
import { SolanaMark } from "@/components/brand/Logos";
import { useApp } from "@/lib/store";
import { getInitials } from "@/lib/mock/data";
import { formatAUD } from "@/lib/utils";

export default function ConfirmPage() {
  const router = useRouter();
  const { sendFlow, executeSend, balance } = useApp();
  const [sending, setSending] = useState(false);
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    if (trackRef.current) setTrackWidth(trackRef.current.offsetWidth - 56);
  }, []);

  const opacity = useTransform(x, [0, trackWidth * 0.5], [1, 0.3]);
  const labelOpacity = useTransform(x, [0, trackWidth * 0.6], [1, 0]);

  useEffect(() => {
    if (!sendFlow.recipient || sendFlow.amount <= 0) {
      router.push("/send");
    }
  }, [sendFlow, router]);

  if (!sendFlow.recipient) return null;
  const recipient = sendFlow.recipient;

  async function handleSend() {
    if (sending) return;
    setSending(true);
    try {
      const { tx } = await executeSend();
      router.push(`/sent?id=${tx.id}`);
    } catch {
      setSending(false);
    }
  }

  // Split amount for layout
  const dollars = Math.floor(sendFlow.amount);
  const cents = (sendFlow.amount % 1).toFixed(2).slice(2);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Confirm" />

      {/* Recipient */}
      <div className="flex flex-col items-center px-6 pt-4">
        <Eyebrow>SENDING TO</Eyebrow>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/80">
            {getInitials(recipient.name)}
          </div>
          <div>
            <div className="text-[22px] font-bold tracking-head text-white">
              {recipient.name}
            </div>
            <div className="text-sm text-white/55">@{recipient.handle}</div>
          </div>
        </div>
      </div>

      {/* Amount with hero glow — the one app screen where glow is earned */}
      <div className="flex flex-col items-center px-6 pt-8">
        <div className="flex items-baseline">
          <Counter className="text-[36px] text-white" glow>$</Counter>
          <Counter className="text-[64px] leading-none text-white" glow>
            {dollars}
          </Counter>
          <Counter className="text-[36px] text-white" glow>.{cents}</Counter>
        </div>
        {sendFlow.note && (
          <p className="mt-3 text-base font-normal text-white/70">{sendFlow.note}</p>
        )}
      </div>

      {/* Receipt rows */}
      <div className="mx-6 mt-8 overflow-hidden rounded-2xl bg-white/[0.03]">
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-sm font-semibold text-white/55">From</span>
          <span className="text-sm font-semibold text-white">
            Fluid · {formatAUD(balance)}
          </span>
        </div>
        <div className="border-t border-white/[0.05]" />
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-sm font-semibold text-white/55">Network fee</span>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-mint-glow">
            Free ·
            <SolanaMark className="h-3.5 w-4" />
            <span className="text-white/85">Solana</span>
          </span>
        </div>
        <div className="border-t border-white/[0.05]" />
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-sm font-semibold text-white/55">Arrives</span>
          <span className="text-sm font-semibold text-mint-glow">
            In 0.4 seconds
          </span>
        </div>
      </div>

      {/* Slide-to-send */}
      <div className="mt-auto px-6 pb-8">
        <div
          ref={trackRef}
          className="relative h-14 w-full overflow-hidden rounded-full bg-mint"
        >
          {/* Label */}
          <motion.div
            style={{ opacity: labelOpacity }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-base font-semibold text-mint-ink"
          >
            Slide to send
          </motion.div>
          {/* Drag handle */}
          <motion.button
            drag="x"
            dragConstraints={{ left: 0, right: trackWidth }}
            dragElastic={0.05}
            dragMomentum={false}
            style={{ x, opacity }}
            onDragEnd={(_, info) => {
              if (info.point.x > trackWidth * 0.7 || info.offset.x > trackWidth * 0.6) {
                x.set(trackWidth);
                handleSend();
              } else {
                x.set(0);
              }
            }}
            disabled={sending}
            aria-label="Slide to send"
            className="absolute left-1 top-1 flex h-12 w-12 cursor-grab items-center justify-center rounded-full bg-mint-ink text-mint shadow-lg active:cursor-grabbing"
          >
            <ChevronRight size={22} />
          </motion.button>
        </div>
      </div>
    </main>
  );
}
