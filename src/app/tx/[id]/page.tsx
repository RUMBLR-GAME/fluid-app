"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { ScreenHeader, Counter, ActionButton } from "@/components/ui/atoms";
import { SolanaMark } from "@/components/brand/Logos";
import { useApp } from "@/lib/store";
import { getInitials } from "@/lib/mock/data";
import { formatAUD, shortenSig } from "@/lib/utils";
import { Repeat, Receipt, Share2 } from "lucide-react";

export default function TxDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const tx = useApp((s) => s.transactions.find((t) => t.id === id));

  if (!tx) {
    return (
      <main className="flex min-h-[100dvh] flex-col bg-black">
        <div className="h-[54px]" />
        <ScreenHeader title="Transaction" />
        <p className="mt-12 px-6 text-center text-white/55">
          Transaction not found.
        </p>
      </main>
    );
  }

  const isReceive = tx.type === "receive" || tx.type === "topup" || tx.type === "earn";
  const sign = isReceive ? "+" : "−";
  const amountColor = isReceive ? "text-mint-glow" : "text-white";

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Transaction" />

      {/* Recipient header */}
      <div className="flex flex-col items-center px-6 pt-2">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.05] text-base font-bold text-white/80">
          {getInitials(tx.counterparty.name)}
        </div>
        <h1 className="mt-3 text-[22px] font-bold tracking-head text-white">
          {tx.counterparty.name}
        </h1>
        <p className="text-sm text-white/55">@{tx.counterparty.handle}</p>
      </div>

      {/* Amount */}
      <div className="flex flex-col items-center px-6 pt-6">
        <div className="flex items-baseline">
          <Counter className={`text-[36px] ${amountColor}`}>{sign} $</Counter>
          <Counter className={`text-[48px] leading-none ${amountColor}`}>
            {Math.floor(tx.amount)}
          </Counter>
          <Counter className={`text-[36px] ${amountColor}/60`}>
            .{(tx.amount % 1).toFixed(2).slice(2)}
          </Counter>
        </div>
        {tx.note && (
          <p className="mt-3 text-base font-normal text-white/70">{tx.note}</p>
        )}
      </div>

      {/* Action row */}
      <div className="mt-8 grid grid-cols-3 gap-2 px-6">
        <ActionButton
          icon={Repeat}
          label="Repeat"
          onClick={() => router.push("/send")}
        />
        <ActionButton icon={Receipt} label="Receipt" />
        <ActionButton icon={Share2} label="Share" />
      </div>

      {/* Receipt rows */}
      <div className="mx-6 mt-8 overflow-hidden rounded-2xl bg-white/[0.03]">
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-sm font-semibold text-white/55">Date</span>
          <span className="text-sm font-semibold text-white">
            {tx.timestamp.toLocaleDateString("en-AU", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}{" "}
            ·{" "}
            {tx.timestamp.toLocaleTimeString("en-AU", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        </div>
        <div className="border-t border-white/[0.05]" />
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-sm font-semibold text-white/55">Status</span>
          <span className="text-sm font-semibold text-mint-glow">Confirmed</span>
        </div>
        <div className="border-t border-white/[0.05]" />
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-sm font-semibold text-white/55">Network fee</span>
          <span className="text-sm font-semibold text-mint-glow">Free</span>
        </div>
        {tx.signature && (
          <>
            <div className="border-t border-white/[0.05]" />
            <a
              href={`https://solscan.io/tx/${tx.signature}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-4 hover:bg-white/[0.02]"
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-white/85">
                <SolanaMark className="h-3.5 w-4" />
                View on Solscan
              </span>
              <ExternalLink size={14} className="text-white/55" />
            </a>
          </>
        )}
      </div>

      {/* Help footer */}
      <div className="mt-auto px-6 pb-8 pt-12 text-center">
        <p className="text-sm text-white/55">
          Something wrong?{" "}
          <button className="font-semibold text-mint-glow hover:text-mint">
            Get help
          </button>
        </p>
      </div>
    </main>
  );
}
