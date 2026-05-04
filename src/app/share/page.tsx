"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Link as LinkIcon, ImageDown, Check } from "lucide-react";
import { ScreenHeader, Eyebrow, Counter } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";
import { formatAUD } from "@/lib/utils";

function ShareInner() {
  const router = useRouter();
  const params = useSearchParams();
  const txId = params.get("id");
  const tx = useApp((s) => s.transactions.find((t) => t.id === txId));
  const [copied, setCopied] = useState(false);

  if (!tx) {
    return (
      <main className="flex min-h-[100dvh] flex-col bg-black">
        <div className="h-[54px]" />
        <ScreenHeader title="Share" />
        <p className="mt-12 px-6 text-center text-white/55">
          Transaction not found.
        </p>
      </main>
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
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Share receipt" onBack={() => router.back()} />

      {/* Receipt preview card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-6 mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
      >
        <div className="flex items-center justify-between">
          <Eyebrow>FLUID RECEIPT</Eyebrow>
          <span className="text-[10px] font-bold uppercase tracking-eyebrow text-mint-glow/70">
            ON-CHAIN
          </span>
        </div>

        <div className="mt-6 flex items-baseline">
          <Counter className="text-[28px]">$</Counter>
          <Counter className="text-[48px] leading-none">
            {Math.floor(tx.amount)}
          </Counter>
          <Counter className="text-[28px] text-white/55">
            .{(tx.amount % 1).toFixed(2).slice(2)}
          </Counter>
        </div>

        <p className="mt-3 text-sm text-white/65">
          {tx.type === "send" ? "to" : "from"}{" "}
          <span className="font-semibold text-white">
            {tx.counterparty.name}
          </span>
        </p>

        {tx.note && (
          <p className="mt-1 text-sm text-white/55">{tx.note}</p>
        )}

        <div className="mt-6 border-t border-white/[0.05] pt-4">
          <div className="flex justify-between text-xs">
            <span className="text-white/45">Settled in</span>
            <span className="font-semibold text-mint-glow">0.4 seconds</span>
          </div>
          <div className="mt-2 flex justify-between text-xs">
            <span className="text-white/45">Network fee</span>
            <span className="font-semibold text-white/85">Free</span>
          </div>
        </div>
      </motion.div>

      {/* Share options */}
      <div className="mt-8 px-6">
        <Eyebrow className="mb-3 block">SHARE WITH</Eyebrow>
        <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
          <ShareRow
            icon={MessageCircle}
            label="Message"
            description="iMessage, WhatsApp, anywhere"
            onClick={() => router.back()}
          />
          <ShareRow
            icon={Mail}
            label="Email"
            description="Send as receipt"
            onClick={() => router.back()}
          />
          <ShareRow
            icon={LinkIcon}
            label={copied ? "Link copied" : "Copy link"}
            description={copied ? "Paste anywhere" : link}
            onClick={copyLink}
            mintLabel={copied}
          />
          <ShareRow
            icon={ImageDown}
            label="Save as image"
            description="Receipt PNG to camera roll"
            onClick={() => router.back()}
            isLast
          />
        </ul>
      </div>

      {copied && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-12 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-mint px-4 py-3 text-sm font-semibold text-mint-ink shadow-lg"
        >
          <Check size={16} strokeWidth={3} />
          Copied to clipboard
        </motion.div>
      )}
    </main>
  );
}

function ShareRow({
  icon: Icon,
  label,
  description,
  onClick,
  mintLabel = false,
  isLast = false,
}: {
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  label: string;
  description: string;
  onClick: () => void;
  mintLabel?: boolean;
  isLast?: boolean;
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className={
          isLast
            ? "flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.02]"
            : "flex w-full items-center gap-3 border-b border-white/[0.05] px-4 py-4 text-left transition-colors hover:bg-white/[0.02]"
        }
      >
        <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
          <Icon size={18} className="text-mint-glow" />
        </div>
        <div className="min-w-0 flex-1">
          <div
            className={
              mintLabel
                ? "text-sm font-semibold text-mint-glow"
                : "text-sm font-semibold text-white/90"
            }
          >
            {label}
          </div>
          <div className="truncate text-xs text-white/55">{description}</div>
        </div>
      </button>
    </li>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={null}>
      <ShareInner />
    </Suspense>
  );
}
