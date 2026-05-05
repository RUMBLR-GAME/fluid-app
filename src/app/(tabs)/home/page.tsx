"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen } from "@/components/layout/Screen";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { useApp } from "@/lib/store";
import { Eyebrow, Avatar, AmountDisplay } from "@/components/display";
import { ActionTile, IconButton } from "@/components/actions";
import {
  Send,
  ArrowDownLeft,
  Plus,
  Bell,
} from "@/components/icons";
import { formatAUD, formatRelativeTime } from "@/lib/utils";

export default function HomePage() {
  const router = useRouter();
  const { user, balance, transactions } = useApp();
  const recent = transactions.slice(0, 5);

  return (
    <Screen withTabBar>
      {/* Top bar */}
      <header className="flex h-12 shrink-0 items-center justify-between px-5 mt-1">
        <Link href="/profile" aria-label="Profile">
          <Avatar name={user.name} size="sm" tone="mint" />
        </Link>
        <IconButton aria-label="Notifications">
          <Bell size="md" className="text-white/80" />
        </IconButton>
      </header>

      <DemoBanner />

      {/* Balance hero — the only thing that matters above the fold */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 mt-9 flex flex-col items-center text-center"
      >
        <Eyebrow>AVAILABLE</Eyebrow>
        <div className="mt-3">
          <AmountDisplay amount={balance} size="xl" />
        </div>
        <Link
          href="/earn"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-mint/[0.08] border border-mint/15 px-3.5 py-2 active:bg-mint/15 transition-colors"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
          </span>
          <span className="t-sm font-semibold text-mint-glow">
            Earning {user.yieldRate.toFixed(2)}% p.a.
          </span>
        </Link>
      </motion.section>

      {/* Three actions — calm, generous, never four */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="px-5 mt-10 grid grid-cols-3 gap-3"
      >
        <ActionTile
          icon={<Send size="md" />}
          label="Send"
          onClick={() => router.push("/send")}
        />
        <ActionTile
          icon={<ArrowDownLeft size="md" />}
          label="Receive"
          onClick={() => router.push("/request")}
        />
        <ActionTile
          icon={<Plus size="md" />}
          label="Top up"
          onClick={() => router.push("/topup")}
        />
      </motion.section>

      {/* Recent */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="px-5 mt-10 pb-6 flex-1"
      >
        <div className="flex items-center justify-between mb-1">
          <h2 className="t-h3 text-white">Recent</h2>
          <Link
            href="/activity"
            className="t-sm font-semibold text-mint-glow active:opacity-70"
          >
            See all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="mt-7 text-center">
            <p className="t-sm text-white/55 max-w-[260px] mx-auto">
              Send your first payment, top up, or share your @handle to get
              going.
            </p>
          </div>
        ) : (
          <ul className="-mx-2">
            {recent.map((tx) => (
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
        )}
      </motion.section>
    </Screen>
  );
}
