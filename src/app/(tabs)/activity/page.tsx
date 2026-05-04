"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useApp } from "@/lib/store";
import { Eyebrow } from "@/components/ui/atoms";
import { formatAUD, formatRelativeTime } from "@/lib/utils";
import { getInitials, type Transaction } from "@/lib/mock/data";

type Filter = "all" | "sent" | "received";

function groupByDay(txs: Transaction[]): Map<string, Transaction[]> {
  const groups = new Map<string, Transaction[]>();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  for (const tx of txs) {
    const d = tx.timestamp;
    let label;
    if (d >= today) label = "TODAY";
    else if (d >= yesterday) label = "YESTERDAY";
    else label = d.toLocaleDateString("en-AU", { weekday: "long" }).toUpperCase();

    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(tx);
  }
  return groups;
}

export default function ActivityPage() {
  const { transactions } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = transactions.filter((tx) => {
    if (filter === "sent" && tx.type !== "send") return false;
    if (filter === "received" && tx.type !== "receive") return false;
    if (
      query &&
      !tx.counterparty.name.toLowerCase().includes(query.toLowerCase()) &&
      !(tx.note?.toLowerCase().includes(query.toLowerCase()))
    )
      return false;
    return true;
  });

  const grouped = groupByDay(filtered);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <div className="px-6 pt-2">
        <h1 className="text-[36px] font-bold tracking-hero text-white">Activity</h1>
      </div>

      <div className="mt-4 px-6">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-4 py-3">
          <Search size={18} className="text-white/55" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 flex gap-2 px-6">
        {(["all", "sent", "received"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={
              filter === f
                ? "rounded-full bg-mint/15 px-4 py-1.5 text-xs font-semibold text-mint-glow ring-1 ring-mint/30"
                : "rounded-full bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-white/55 hover:text-white/80"
            }
          >
            {f === "all" ? "All" : f === "sent" ? "Sent" : "Received"}
          </button>
        ))}
      </div>

      <div className="mt-6 flex-1 overflow-y-auto px-6 pb-8 no-scrollbar">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center pt-20 text-center">
            <div className="affordance-mint flex h-16 w-16 items-center justify-center rounded-full">
              <Search size={28} className="text-mint-glow" />
            </div>
            <h2 className="mt-6 text-[22px] font-bold tracking-head text-white">
              Nothing yet.
            </h2>
            <p className="mt-2 max-w-[260px] text-sm text-white/55">
              Send your first payment, top up, or share your @handle to get
              going.
            </p>
          </div>
        ) : grouped.size === 0 ? (
          <div className="flex flex-col items-center pt-24 text-center">
            <p className="text-white/55">No transactions match.</p>
          </div>
        ) : (
          [...grouped.entries()].map(([label, items]) => (
            <section key={label} className="mb-6">
              <Eyebrow className="mb-3 block">{label}</Eyebrow>
              <ul className="flex flex-col gap-1">
                {items.map((tx) => (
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
            </section>
          ))
        )}
      </div>
    </main>
  );
}
