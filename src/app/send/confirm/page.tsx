"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { Avatar, AmountDisplay } from "@/components/display";
import { Card, Divider } from "@/components/actions";
import { ChevronRight } from "@/components/icons";
import { SolanaMark } from "@/components/brand/marks";
import { useApp } from "@/lib/store";
import { formatAUD } from "@/lib/utils";
import { track, amountBand } from "@/lib/analytics";

const TRACK_HEIGHT = 56;
const THUMB_SIZE = 48;
const PADDING = (TRACK_HEIGHT - THUMB_SIZE) / 2;

export default function ConfirmPage() {
  const router = useRouter();
  const { sendFlow, executeSend, balance } = useApp();
  const [sending, setSending] = useState(false);
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);

  // Measure track width on mount and on resize
  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        const w = trackRef.current.offsetWidth - THUMB_SIZE - PADDING * 2;
        setTrackWidth(w);
      }
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    return () => ro?.disconnect();
  }, []);

  // Fade out the label as user slides
  const labelOpacity = useTransform(
    x,
    [0, Math.max(trackWidth * 0.4, 1)],
    [1, 0]
  );

  // Fill the track with brighter mint as user slides
  const fillWidth = useTransform(
    x,
    [0, Math.max(trackWidth, 1)],
    [`${THUMB_SIZE + PADDING * 2}px`, "100%"]
  );

  useEffect(() => {
    if (!sendFlow.recipient || sendFlow.amount <= 0) router.push("/send");
  }, [sendFlow, router]);

  if (!sendFlow.recipient) return null;
  const recipient = sendFlow.recipient;

  async function handleSend() {
    if (sending) return;
    setSending(true);
    const band = amountBand(sendFlow.amount);
    track("send_confirmed", { amount_band: band });
    try {
      const { tx } = await executeSend();
      track("send_completed", { amount_band: band });
      router.replace(`/sent?id=${tx.id}`);
    } catch {
      setSending(false);
      x.set(0);
    }
  }

  return (
    <Screen>
      <Header title="Confirm" />

      {/* Recipient */}
      <div className="px-5 mt-1 flex flex-col items-center text-center">
        <Avatar name={recipient.name} size="lg" />
        <div className="t-eyebrow text-mint-glow/70 mt-3">SENDING TO</div>
        <div className="t-h3 text-white mt-1">{recipient.name}</div>
        <div className="t-sm text-white/45">@{recipient.handle}</div>
      </div>

      {/* Amount with hero glow */}
      <div className="flex flex-col items-center mt-9 px-5">
        <AmountDisplay amount={sendFlow.amount} size="lg" glow />
        {sendFlow.note && (
          <p className="t-base text-white/65 mt-3 text-center max-w-[260px]">{sendFlow.note}</p>
        )}
      </div>

      {/* Receipt */}
      <div className="px-5 mt-9">
        <Card>
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="t-sm text-white/55">From</span>
            <span className="t-sm font-semibold text-white">
              Fluid · {formatAUD(balance)}
            </span>
          </div>
          <Divider />
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="t-sm text-white/55">Network fee</span>
            <span className="flex items-center gap-1.5">
              <span className="t-sm font-semibold text-mint-glow">Free</span>
              <span className="t-sm text-white/35">·</span>
              <SolanaMark className="h-3 w-3.5" />
              <span className="t-sm font-semibold text-white/85">Solana</span>
            </span>
          </div>
          <Divider />
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="t-sm text-white/55">Arrives</span>
            <span className="t-sm font-semibold text-mint-glow">In 0.4 seconds</span>
          </div>
        </Card>
      </div>

      {/* Slide to send */}
      <div className="mt-auto px-5 pb-7 pt-7">
        <div
          ref={trackRef}
          className="relative w-full overflow-hidden rounded-full bg-white/[0.06]"
          style={{ height: TRACK_HEIGHT }}
        >
          {/* Animated fill that grows as you slide */}
          <motion.div
            className="absolute inset-y-0 left-0 bg-mint/20 rounded-full pointer-events-none"
            style={{ width: fillWidth }}
          />

          {/* Label */}
          <motion.div
            style={{ opacity: labelOpacity }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-[15px] font-semibold text-white/75"
          >
            <span className="ml-12">Slide to send</span>
          </motion.div>

          {/* Slidable thumb */}
          <motion.button
            drag={trackWidth > 0 ? "x" : false}
            dragConstraints={{ left: 0, right: trackWidth }}
            dragElastic={0.02}
            dragMomentum={false}
            style={{
              x,
              width: THUMB_SIZE,
              height: THUMB_SIZE,
              left: PADDING,
              boxShadow: "0 4px 16px rgba(102,205,131,0.35)",
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x > trackWidth * 0.6) {
                x.set(trackWidth);
                handleSend();
              } else {
                // Spring back
                const v = x.get();
                if (v > 0) {
                  x.set(0);
                }
              }
            }}
            onClick={() => {
              // Tap fallback when no drag occurred
              if (x.get() < 10 && trackWidth > 0) {
                x.set(trackWidth);
                handleSend();
              }
            }}
            disabled={sending || trackWidth === 0}
            aria-label="Slide to send"
            className="absolute top-1 flex items-center justify-center rounded-full bg-mint text-mint-ink shadow-lg cursor-grab active:cursor-grabbing"
          >
            <ChevronRight size="md" strokeWidth={2.4} />
          </motion.button>
        </div>
      </div>
    </Screen>
  );
}
