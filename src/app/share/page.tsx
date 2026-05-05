"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { Avatar, AmountDisplay, Eyebrow } from "@/components/display";
import { Card, Divider, ListRow } from "@/components/actions";
import { Message, Mail, Link as LinkIcon, Image, Check, Copy } from "@/components/icons";
import { useApp } from "@/lib/store";
import { shortenSig } from "@/lib/utils";

function ShareInner() {
  const router = useRouter();
  const params = useSearchParams();
  const txId = params.get("id");
  const tx = useApp((s) => s.transactions.find((t) => t.id === txId));
  const [copied, setCopied] = useState(false);

  if (!tx) {
    return (
      <Screen>
        <Header title="Share" />
        <div className="flex-1 flex items-center justify-center px-5">
          <p className="t-sm text-white/55">Transaction not found.</p>
        </div>
      </Screen>
    );
  }

  const link = `fluid.au/r/${tx.signature?.slice(0, 8)}`;

  function copyLink() {
    if (typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Screen>
      <Header title="Share receipt" />

      {/* Receipt preview */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-5 mt-2"
      >
        <div className="rounded-card border border-white/[0.06] bg-white/[0.02] px-5 py-5">
          <div className="flex items-center justify-between">
            <Eyebrow>FLUID RECEIPT</Eyebrow>
            <Eyebrow tone="muted">ON-CHAIN</Eyebrow>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Avatar name={tx.counterparty.name} size="sm" />
            <div className="min-w-0">
              <div className="t-sm text-white/55">
                {tx.type === "send" ? "to" : "from"}
              </div>
              <div className="t-base text-white truncate">
                {tx.counterparty.name}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <AmountDisplay amount={tx.amount} size="md" />
          </div>

          {tx.note && (
            <p className="t-sm text-white/65 mt-2">{tx.note}</p>
          )}

          <div className="mt-5 pt-4 border-t border-white/[0.05] flex justify-between">
            <span className="t-sm text-white/45">Settled in</span>
            <span className="t-sm font-semibold text-mint-glow">0.4 seconds</span>
          </div>
          <div className="mt-2 flex justify-between">
            <span className="t-sm text-white/45">Network fee</span>
            <span className="t-sm font-semibold text-white/85">Free</span>
          </div>
          {tx.signature && (
            <div className="mt-2 flex justify-between">
              <span className="t-sm text-white/45">TX</span>
              <span className="t-sm font-mono text-white/85">
                {shortenSig(tx.signature, 4)}
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Share methods */}
      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">SHARE WITH</Eyebrow>
        <Card>
          <ListRow
            icon={<Message size="md" />}
            label="Message"
            description="iMessage, WhatsApp, anywhere"
            onClick={() => router.back()}
          />
          <Divider />
          <ListRow
            icon={<Mail size="md" />}
            label="Email"
            description="Send as receipt"
            onClick={() => router.back()}
          />
          <Divider />
          <ListRow
            icon={copied ? <Check size="md" /> : <LinkIcon size="md" />}
            label={copied ? "Link copied" : "Copy link"}
            description={copied ? "Paste anywhere" : link}
            onClick={copyLink}
          />
          <Divider />
          <ListRow
            icon={<Image size="md" />}
            label="Save as image"
            description="Receipt PNG to camera roll"
            onClick={() => router.back()}
          />
        </Card>
      </div>
    </Screen>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={null}>
      <ShareInner />
    </Suspense>
  );
}
