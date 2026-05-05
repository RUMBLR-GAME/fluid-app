"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow, Avatar } from "@/components/display";
import { Button, Card, Divider, ListRow } from "@/components/actions";
import { Copy, Check, Send, Mail, Message } from "@/components/icons";
import { useApp } from "@/lib/store";
import { track } from "@/lib/analytics";
import { SolanaMark, PoweredBySolana } from "@/components/brand/marks";

export default function RequestPage() {
  const { user } = useApp();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    track("receive_qr_viewed");
  }, []);

  function copyHandle() {
    if (typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(`@${user.handle}`);
    track("handle_copied");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Screen>
      <Header title="Receive" />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center px-5 mt-2"
      >
        {/* Avatar at top */}
        <Avatar name={user.name} size="lg" tone="mint" />
        <h2 className="t-h3 text-white mt-3">{user.name}</h2>
        <button
          onClick={copyHandle}
          className="mt-1 inline-flex items-center gap-1.5 t-sm font-semibold text-mint-glow active:opacity-70"
        >
          @{user.handle}
          {copied ? <Check size="sm" /> : <Copy size="sm" />}
        </button>

        {/* QR code surface */}
        <div className="mt-7 rounded-card p-5 bg-white">
          <div className="relative h-[220px] w-[220px]">
            <QRPattern />
            {/* Center logo overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white rounded-md p-1.5">
                <div className="w-9 h-9 rounded-md bg-mint flex items-center justify-center">
                  <svg viewBox="0 0 197.65 117.46" className="w-6 h-3.5" fill="none">
                    <path
                      fill="#0F2E1A"
                      d="M131.72,50.07c4.75-4.63,10.74-5.41,16.77-2.72l2.7-11.58c.24-1.04,2.27-2.63,3.32-2.66,1.23-.04,3.51,2.37,3.22,3.63l-6.53,28.33c-.84,3.66,3.12,2.47,5.55,5.55.68.86-.83,3.78-1.94,4.09-2.79.77-6.34-.87-8.64-2.98-5.4,4.66-12.62,5.1-17.75-.06-4.3,3.94-9.91,4.54-14.44,1.01-4.78,3.22-10.47,3.24-14.55-.97-5.26,4.54-12.11,4.18-16.9.26-2.7,1.77-6.02,3.12-8.79,3.11-2.2-.01-6.12-2.2-6.96-4.83-1.15-3.62-.22-7.55.51-11.96l-13.1,7.79c.51,8.2.94,16.63-1.31,24.27-1.71,5.81-6.87,8.54-12.14,7.51s-8.06-6.13-7.31-12c1.06-8.3,5.43-15.36,11.98-20.87,1.37-1.15,2-3.24,1.59-5.46l-10.23,4.86c-1.17.56-4.06-1.3-4.25-2.51s1.21-3.21,2.5-3.9l11.44-6.11c-.4-11.81-1.81-26.73,6.19-32.47,2.58-1.86,7.91-2.33,10.59-.77,10.11,5.91,3.94,23.79-8.62,34.89-.99.88-1.35,3.53-.67,4.74,23.49-9.55,17.91-34.77,24.7-34.81,1.2,0,2.95,1.93,3.38,3.4l-9.86,41.05c3.91,1.19,6.66-.74,7.47-3.76l5.45-20.18c.32-1.2,2.64-2.37,3.66-2.32,1.22.07,3.01,2.75,2.68,4.01l-4.51,17.23c-.31,1.18.57,4.32,1.52,5,3.11,2.22,9.2-1.48,10.79-7.95l2.93-11.92c.31-1.24,3.19-2.51,4.23-2.13,1.22.44,2.43,2.75,2.03,4.42l-3.89,16.3c-.21.87,3.22,2.27,3.93,1.75.89-.65,2.69-2.15,2.98-3.35l3.13-12.87c.44-1.81,2.38-3.45,3.93-3.14,1.87.36,2.9,2.73,2.5,4.57l-3.04,14.13c9.91,3.21,5.55-9.61,13.76-17.61ZM53.09,45.31c9.02-8.03,10.63-21.55,5.84-21.25-5.94.36-7.05,11.61-5.84,21.25ZM139.7,68.06c4.72-1.71,9.1-11.84,4.26-14.78-5.72-3.48-11.93,5.03-11.26,10.42.24,1.92,1.23,4.24,2.35,4.76.94.43,3.09.16,4.66-.41ZM47.85,71.79c-7.59,6.91-10.31,19.17-5.31,19.85s6.18-10.55,5.31-19.85Z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="t-sm text-white/55 mt-5 text-center max-w-[280px]">
          Anyone with this code or your handle can send you AUDD instantly.
        </p>
      </motion.div>

      {/* Solana network indicator */}
      <div className="px-5 mt-6 flex justify-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1.5">
          <SolanaMark className="h-2.5 w-3" />
          <span className="t-eyebrow text-white/55">RECEIVE ON SOLANA</span>
        </div>
      </div>

      {/* Share buttons */}
      <div className="mt-auto px-5 pb-7 pt-9 grid grid-cols-3 gap-2.5">
        <button className="flex flex-col items-center gap-2 py-3 rounded-md surface-1 active:scale-95 transition-transform">
          <Message size="md" className="text-mint-glow" />
          <span className="t-sm font-semibold text-white">Message</span>
        </button>
        <button className="flex flex-col items-center gap-2 py-3 rounded-md surface-1 active:scale-95 transition-transform">
          <Mail size="md" className="text-mint-glow" />
          <span className="t-sm font-semibold text-white">Email</span>
        </button>
        <button
          onClick={copyHandle}
          className="flex flex-col items-center gap-2 py-3 rounded-md surface-1 active:scale-95 transition-transform"
        >
          {copied ? (
            <Check size="md" className="text-mint" />
          ) : (
            <Copy size="md" className="text-mint-glow" />
          )}
          <span className="t-sm font-semibold text-white">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </Screen>
  );
}

/**
 * Static decorative QR pattern.
 * Real receiver address would generate a real QR code (qrcode.js, etc) in production.
 */
function QRPattern() {
  return (
    <svg viewBox="0 0 21 21" className="absolute inset-0 w-full h-full" shapeRendering="crispEdges">
      {/* Generated pseudo-random pattern via known cells. Three corner finders. */}
      <rect width="21" height="21" fill="white" />
      {/* Position markers (3 corners) */}
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="black" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="black" />
        </g>
      ))}
      {/* Random data cells */}
      {Array.from({ length: 110 }).map((_, i) => {
        const x = (i * 7) % 21;
        const y = Math.floor((i * 7) / 21) % 21;
        // Skip near corners
        if ((x < 8 && y < 8) || (x > 13 && y < 8) || (x < 8 && y > 13)) return null;
        const fill = (i * 13 + x * 3 + y * 5) % 3 === 0 ? "black" : "white";
        return <rect key={i} x={x} y={y} width="1" height="1" fill={fill} />;
      })}
      {/* Sprinkle in more cells for density */}
      {Array.from({ length: 80 }).map((_, i) => {
        const seed = i * 31;
        const x = (seed * 7 + 3) % 21;
        const y = ((seed * 11) >> 1) % 21;
        if ((x < 8 && y < 8) || (x > 13 && y < 8) || (x < 8 && y > 13)) return null;
        // Don't overlap with center logo (cells 9-11, 9-11)
        if (x >= 9 && x <= 11 && y >= 9 && y <= 11) return null;
        return <rect key={`b-${i}`} x={x} y={y} width="1" height="1" fill="black" />;
      })}
    </svg>
  );
}
