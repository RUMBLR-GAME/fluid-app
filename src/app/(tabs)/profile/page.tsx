"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { useApp } from "@/lib/store";
import { track } from "@/lib/analytics";
import { Avatar, Eyebrow, AmountDisplay } from "@/components/display";
import { Button, Card, Divider, ListRow } from "@/components/actions";
import { PoweredBySolana } from "@/components/brand/marks";
import {
  ArrowDownLeft,
  Send,
  Trending,
  Copy,
  Check,
  Gift,
  ChevronRight,
  ScanQR,
  Shield,
  Message,
  Sparkles,
} from "@/components/icons";
import { formatAUD } from "@/lib/utils";

export default function ProfilePage() {
  const router = useRouter();
  const { user, transactions, balance } = useApp();
  const [copied, setCopied] = useState(false);

  // Calculate this-month stats from transactions
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthly = transactions.filter((t) => t.timestamp >= monthStart);
  const sentThisMonth = monthly
    .filter((t) => t.type === "send")
    .reduce((sum, t) => sum + t.amount, 0);
  const receivedThisMonth = monthly
    .filter((t) => t.type === "receive")
    .reduce((sum, t) => sum + t.amount, 0);
  const yieldThisMonth = (balance * (user.yieldRate / 100)) / 12;

  function copyHandle() {
    if (typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(`@${user.handle}`);
    track("handle_copied");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Screen withTabBar>
      {/* Identity hero */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 pt-3 flex flex-col items-center"
      >
        <Avatar name={user.name} size="xl" tone="mint" />
        <h1 className="t-h2 text-white mt-4">{user.name}</h1>

        {/* @handle as tappable affordance */}
        <button
          onClick={copyHandle}
          className="mt-1 inline-flex items-center gap-1.5 text-mint-glow active:opacity-70 transition-opacity"
        >
          <span className="t-base font-semibold">@{user.handle}</span>
          {copied ? <Check size="xs" /> : <Copy size="xs" />}
        </button>
      </motion.div>

      {/* Share affordances row */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        className="px-5 mt-7 grid grid-cols-3 gap-3"
      >
        <button
          onClick={() => router.push("/request")}
          className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="affordance flex h-12 w-12 items-center justify-center rounded-full text-mint-glow">
            <ScanQR size="md" />
          </span>
          <span className="t-sm font-semibold text-white">QR code</span>
        </button>
        <button
          onClick={copyHandle}
          className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="affordance flex h-12 w-12 items-center justify-center rounded-full text-mint-glow">
            {copied ? <Check size="md" /> : <Copy size="md" />}
          </span>
          <span className="t-sm font-semibold text-white">
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
        <button
          onClick={() => router.push("/refer")}
          className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="affordance flex h-12 w-12 items-center justify-center rounded-full text-mint-glow">
            <Gift size="md" />
          </span>
          <span className="t-sm font-semibold text-white">Invite</span>
        </button>
      </motion.div>

      {/* This month stats */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="px-5 mt-9"
      >
        <Eyebrow className="block mb-3 px-1">THIS MONTH</Eyebrow>
        <Card>
          <div className="grid grid-cols-3 divide-x divide-white/[0.05]">
            <div className="px-4 py-4 flex flex-col items-center">
              <Send size="sm" className="text-white/45 mb-2" />
              <span className="t-h3 tabular text-white">
                {formatAUD(sentThisMonth, { compact: true })}
              </span>
              <span className="t-eyebrow text-white/40 mt-1">SENT</span>
            </div>
            <div className="px-4 py-4 flex flex-col items-center">
              <ArrowDownLeft size="sm" className="text-white/45 mb-2" />
              <span className="t-h3 tabular text-white">
                {formatAUD(receivedThisMonth, { compact: true })}
              </span>
              <span className="t-eyebrow text-white/40 mt-1">RECEIVED</span>
            </div>
            <div className="px-4 py-4 flex flex-col items-center">
              <Trending size="sm" className="text-mint-glow mb-2" />
              <span className="t-h3 tabular text-mint-glow">
                {formatAUD(yieldThisMonth, { compact: true })}
              </span>
              <span className="t-eyebrow text-white/40 mt-1">EARNED</span>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Refer banner — Cash App-style promotional element */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.24 }}
        className="px-5 mt-7"
      >
        <button
          onClick={() => router.push("/refer")}
          className="w-full relative overflow-hidden rounded-card text-left active:scale-[0.99] transition-transform"
          style={{
            background:
              "linear-gradient(135deg, rgba(102,205,131,0.18) 0%, rgba(153,69,255,0.12) 100%)",
            border: "1px solid rgba(102,205,131,0.20)",
          }}
        >
          <div className="px-5 py-4 flex items-center gap-4">
            <div className="affordance flex h-12 w-12 items-center justify-center rounded-full shrink-0">
              <Gift size="md" className="text-mint-glow" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="t-base text-white font-semibold">
                Get $10, give $10
              </div>
              <div className="t-sm text-white/65 mt-0.5">
                Invite friends, both earn AUDD instantly
              </div>
            </div>
            <ChevronRight size="sm" className="text-white/45 shrink-0" />
          </div>
        </button>
      </motion.div>

      {/* Settings entry — single row that goes to settings hub */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.32 }}
        className="px-5 mt-5"
      >
        <Card>
          <ListRow
            icon={<Shield size="md" />}
            label="Settings"
            description="Account, security, notifications"
            showChevron
            onClick={() => router.push("/settings")}
          />
          <Divider />
          <ListRow
            icon={<Sparkles size="md" />}
            label="Coming soon"
            description="Card, international, splits"
            showChevron
            onClick={() => router.push("/coming-soon")}
          />
          <Divider />
          <ListRow
            icon={<Message size="md" />}
            label="Send feedback"
            description="Help shape Fluid · gray@block9.co"
            showChevron
            onClick={() => {
              track("feedback_link_tapped");
              if (typeof window !== "undefined") {
                window.location.href =
                  "mailto:gray@block9.co?subject=Fluid%20feedback&body=What%20I%20liked%3A%0A%0AWhat%20felt%20broken%3A%0A%0AWhat%20I%27d%20want%20next%3A%0A";
              }
            }}
          />
        </Card>
      </motion.div>

      {/* Footer attribution + sign out */}
      <div className="mt-auto pt-10 pb-6 flex flex-col items-center gap-5">
        <PoweredBySolana />
        <button
          className="t-sm text-danger/80 active:text-danger transition-colors"
        >
          Sign out
        </button>
      </div>
    </Screen>
  );
}
