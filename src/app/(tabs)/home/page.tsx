"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Send, ArrowDownLeft, QrCode, Plus, Bell } from "lucide-react";
import { useApp } from "@/lib/store";
import { AUDDCard } from "@/components/ui/AUDDCard";
import { Eyebrow, Counter, ActionButton } from "@/components/ui/atoms";
import { formatAUD, formatRelativeTime } from "@/lib/utils";
import { getInitials } from "@/lib/mock/data";

export default function HomePage() {
  const router = useRouter();
  const { user, balance, transactions, cardFrozen } = useApp();
  const recentTxs = transactions.slice(0, 4);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      {/* Status bar spacer */}
      <div className="h-[54px]" />

      {/* Top bar — avatar + greeting + bell */}
      <div className="flex items-center justify-between px-6">
        <Link href="/profile" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mint/10 text-mint-glow">
            <span className="text-sm font-bold">{user.initials}</span>
          </div>
        </Link>
        <button
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 hover:text-white"
        >
          <Bell size={20} />
        </button>
      </div>

      {/* Balance section */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 px-6"
      >
        <Eyebrow>AVAILABLE BALANCE</Eyebrow>
        <div className="mt-2 flex items-baseline gap-1">
          <Counter className="text-[32px]">$</Counter>
          <Counter className="text-[64px] leading-none">
            {Math.floor(balance).toLocaleString("en-AU")}
          </Counter>
          <Counter className="text-[32px] text-white/55">
            .{(balance % 1).toFixed(2).slice(2)}
          </Counter>
        </div>
        {/* Yield pill */}
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint/8 px-3 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-mint-glow" />
          <span className="text-xs font-semibold text-mint-glow">
            Earning {user.yieldRate}% p.a.
          </span>
        </div>
      </motion.div>

      {/* Action row */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 grid grid-cols-4 gap-2 px-6"
      >
        <ActionButton icon={Send} label="Send" onClick={() => router.push("/send")} />
        <ActionButton icon={ArrowDownLeft} label="Request" onClick={() => router.push("/request")} />
        <ActionButton icon={QrCode} label="Scan" onClick={() => router.push("/scan")} />
        <ActionButton icon={Plus} label="Top up" onClick={() => router.push("/topup")} />
      </motion.div>

      {/* AUDD card — tap to navigate to card detail */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 px-6"
      >
        <Link href="/card" aria-label="Card details">
          <AUDDCard
            holder={user.name}
            cardNumber="•••• 4173"
            variant={cardFrozen ? "frozen" : "default"}
          />
        </Link>
      </motion.div>

      {/* Recent activity */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 flex-1 px-6 pb-8"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[22px] font-bold tracking-head text-white">Recent</h2>
          <Link
            href="/activity"
            className="text-sm font-semibold text-white/55 hover:text-white"
          >
            See all
          </Link>
        </div>
        <ul className="flex flex-col gap-1">
          {recentTxs.map((tx) => (
            <li key={tx.id}>
              <Link
                href={`/tx/${tx.id}`}
                className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/70">
                  {getInitials(tx.counterparty.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white/90">
                    {tx.counterparty.name}
                  </div>
                  <div className="truncate text-xs text-white/55">
                    {tx.note || (tx.type === "topup" ? "Top up" : tx.type === "earn" ? "Interest" : "Payment")}
                    {" · "}
                    {formatRelativeTime(tx.timestamp)}
                  </div>
                </div>
                <div
                  className={
                    tx.type === "send"
                      ? "text-sm font-bold tabular -tracking-[0.02em] text-white"
                      : "text-sm font-bold tabular -tracking-[0.02em] text-mint-glow"
                  }
                >
                  {tx.type === "send" ? "−" : "+"}
                  {formatAUD(tx.amount)}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </main>
  );
}
