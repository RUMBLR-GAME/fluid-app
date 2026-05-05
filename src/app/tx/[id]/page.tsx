"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { useApp } from "@/lib/store";
import { Avatar, AmountDisplay, Eyebrow } from "@/components/display";
import { Card, Divider, Button } from "@/components/actions";
import { ArrowUpRight, Copy, Check } from "@/components/icons";
import { SolanaMark } from "@/components/brand/marks";
import { shortenSig } from "@/lib/utils";
import { useState } from "react";

export default function TxDetailPage() {
  const params = useParams();
  const router = useRouter();
  const txId = params?.id as string;
  const tx = useApp((s) => s.transactions.find((t) => t.id === txId));
  const [copied, setCopied] = useState(false);

  if (!tx) {
    return (
      <Screen>
        <Header title="Receipt" />
        <div className="px-5 mt-12 flex flex-col items-center text-center">
          <p className="t-base text-white/55">Transaction not found.</p>
          <Button className="mt-7" onClick={() => router.push("/activity")}>
            Back to Activity
          </Button>
        </div>
      </Screen>
    );
  }

  const isOutbound = tx.type === "send";
  const sign = isOutbound ? "−" : "+";
  const tone = isOutbound ? "white" : "mint";

  function copySig() {
    if (!tx?.signature || typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(tx.signature);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Screen>
      <Header title="Receipt" />

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-5 mt-2 flex flex-col items-center text-center"
      >
        <Avatar name={tx.counterparty.name} size="lg" />
        <Eyebrow className="mt-4">{isOutbound ? "SENT TO" : "RECEIVED FROM"}</Eyebrow>
        <h2 className="t-h3 text-white mt-1">{tx.counterparty.name}</h2>
        <p className="t-sm text-white/45 mt-0.5">@{tx.counterparty.handle}</p>

        <div className="mt-7">
          <AmountDisplay amount={tx.amount} size="lg" tone={tone} sign={sign} />
        </div>

        {tx.note && (
          <p className="t-base text-white/65 mt-3 max-w-[280px]">{tx.note}</p>
        )}
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="px-5 mt-9"
      >
        <Card>
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="t-sm text-white/55">Date</span>
            <span className="t-sm font-semibold text-white">
              {tx.timestamp.toLocaleDateString("en-AU", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
              {" · "}
              {tx.timestamp.toLocaleTimeString("en-AU", {
                hour: "numeric",
                minute: "2-digit",
              })}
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
            <span className="t-sm text-white/55">Settled in</span>
            <span className="t-sm font-semibold text-mint-glow">0.4 seconds</span>
          </div>
          {tx.signature && (
            <>
              <Divider />
              <button
                onClick={copySig}
                className="w-full flex items-center justify-between px-4 py-3.5 row-tap"
              >
                <span className="t-sm text-white/55">Tx signature</span>
                <span className="flex items-center gap-1.5 t-sm font-semibold tabular text-white">
                  {shortenSig(tx.signature, 4)}
                  {copied ? (
                    <Check size="sm" className="text-mint-glow" />
                  ) : (
                    <Copy size="sm" className="text-white/45" />
                  )}
                </span>
              </button>
            </>
          )}
        </Card>
      </motion.div>

      {tx.signature && (
        <div className="px-5 mt-3.5">
          <a
            href={`https://solscan.io/tx/${tx.signature}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 t-sm font-semibold text-mint-glow active:opacity-70"
          >
            View on Solscan
            <ArrowUpRight size="sm" />
          </a>
        </div>
      )}

      <div className="mt-auto px-5 pb-7 pt-7 space-y-2">
        <Button onClick={() => router.push(`/share?id=${tx.id}`)}>Share receipt</Button>
        <Link href="/activity" className="block">
          <Button variant="ghost">Back to Activity</Button>
        </Link>
      </div>
    </Screen>
  );
}
