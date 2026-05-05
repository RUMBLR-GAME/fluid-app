"use client";

import { useState } from "react";
import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { useApp } from "@/lib/store";
import { Avatar, Eyebrow } from "@/components/display";
import { Search } from "@/components/icons";
import { formatAUD, formatRelativeTime } from "@/lib/utils";
import type { Transaction } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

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

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sent", label: "Sent" },
  { id: "received", label: "Received" },
];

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
      !tx.note?.toLowerCase().includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  const grouped = groupByDay(filtered);

  return (
    <Screen withTabBar>
      <div className="px-5 mt-1">
        <h1 className="t-h1 text-white">Activity</h1>
      </div>

      {/* Search */}
      <div className="px-5 mt-5">
        <div className="flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2.5">
          <Search size="sm" className="text-white/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="flex-1 bg-transparent t-base text-white placeholder:text-white/40 focus:outline-none"
          />
        </div>
      </div>

      {/* Filter pills */}
      <div className="px-5 mt-3.5 flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full px-3.5 py-1.5 t-sm font-semibold transition-colors",
              filter === f.id
                ? "bg-mint text-mint-ink"
                : "bg-white/[0.05] text-white/55 active:text-white"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-5 mt-5 pb-5 no-scrollbar">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center pt-20 text-center">
            <div className="affordance flex h-16 w-16 items-center justify-center rounded-full">
              <Search size="lg" className="text-mint-glow" />
            </div>
            <h2 className="t-h3 text-white mt-5">Nothing yet.</h2>
            <p className="t-sm text-white/55 mt-1.5 max-w-[260px]">
              Send your first payment, top up, or share your @handle to get going.
            </p>
          </div>
        ) : grouped.size === 0 ? (
          <div className="flex flex-col items-center pt-20 text-center">
            <p className="t-sm text-white/55">Nothing matches.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {[...grouped.entries()].map(([label, items]) => (
              <section key={label}>
                <Eyebrow tone="muted" className="block mb-2 px-2">
                  {label}
                </Eyebrow>
                <ul className="-mx-2">
                  {items.map((tx) => (
                    <li key={tx.id}>
                      <Link
                        href={`/tx/${tx.id}`}
                        className="flex items-center gap-3 rounded-md px-2 py-3.5 row-tap"
                      >
                        <Avatar name={tx.counterparty.name} size="md" />
                        <div className="min-w-0 flex-1">
                          <div className="t-base text-white truncate">
                            {tx.counterparty.name}
                          </div>
                          <div className="t-sm text-white/45 truncate">
                            {tx.note ||
                              (tx.type === "topup"
                                ? "Top up"
                                : tx.type === "earn"
                                ? "Interest"
                                : "Payment")}
                            {" · "}
                            {formatRelativeTime(tx.timestamp)}
                          </div>
                        </div>
                        <span
                          className={
                            tx.type === "send"
                              ? "t-base font-semibold tabular text-white"
                              : "t-base font-semibold tabular text-mint-glow"
                          }
                        >
                          {tx.type === "send" ? "−" : "+"}
                          {formatAUD(tx.amount)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </Screen>
  );
}
