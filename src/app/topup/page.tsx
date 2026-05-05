"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Button, Card, Divider, ListRow } from "@/components/actions";
import { Plus, Backspace } from "@/components/icons";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const QUICK_AMOUNTS = [50, 100, 200, 500];

export default function TopUpPage() {
  const router = useRouter();
  const [amount, setAmount] = useState<number>(0);
  const [raw, setRaw] = useState("0");

  useEffect(() => {
    track("topup_started");
  }, []);

  const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"];

  function press(k: string) {
    setRaw((prev) => {
      let next = prev;
      if (k === "del") next = prev.length <= 1 ? "0" : prev.slice(0, -1);
      else if (k === ".") {
        if (prev.includes(".")) return prev;
        next = prev + ".";
      } else {
        next = prev === "0" ? k : prev + k;
        if (next.includes(".")) {
          const [, dec] = next.split(".");
          if (dec && dec.length > 2) return prev;
        }
        if (next.length > 8) return prev;
      }
      setAmount(parseFloat(next) || 0);
      return next;
    });
  }

  function setQuick(n: number) {
    setRaw(n.toString());
    setAmount(n);
  }

  return (
    <Screen>
      <Header title="Top up" />

      {/* Amount display */}
      <div className="flex flex-col items-center justify-center mt-6 px-5">
        <Eyebrow>FROM YOUR BANK</Eyebrow>
        <div className="flex items-baseline tabular mt-3">
          <span className="text-[36px] font-semibold text-white">$</span>
          <span
            className="text-[72px] font-semibold leading-none text-white"
            style={{ letterSpacing: "-0.04em" }}
          >
            {raw.split(".")[0]}
          </span>
          {raw.includes(".") && (
            <span className="text-[36px] font-semibold text-white/60">
              .{raw.split(".")[1] || ""}
            </span>
          )}
        </div>
        <p className="t-sm text-white/45 mt-2">Free · Instant</p>
      </div>

      {/* Quick amounts */}
      <div className="px-5 mt-7 flex gap-2 justify-center">
        {QUICK_AMOUNTS.map((q) => (
          <button
            key={q}
            onClick={() => setQuick(q)}
            className={cn(
              "rounded-full px-4 py-2 t-sm font-semibold transition-colors tabular",
              raw === q.toString()
                ? "bg-mint text-mint-ink"
                : "bg-white/[0.05] text-white/85 active:bg-white/10"
            )}
          >
            ${q}
          </button>
        ))}
      </div>

      {/* Source */}
      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">FROM</Eyebrow>
        <Card>
          <ListRow
            icon={<Plus size="md" />}
            label="CommBank ····5482"
            description="Linked · Instant transfer"
            value="Change"
            onClick={() => {}}
          />
        </Card>
      </div>

      {/* Keypad */}
      <div className="mt-auto px-3">
        <div className="grid grid-cols-3">
          {KEYS.map((k) => (
            <button
              key={k}
              onClick={() => press(k)}
              className="h-16 flex items-center justify-center text-[26px] font-semibold tabular text-white active:bg-white/[0.05] rounded-md transition-colors"
            >
              {k === "del" ? (
                <Backspace size="md" className="text-white/85" />
              ) : (
                k
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-6 pt-2">
        <Button
          disabled={amount <= 0}
          onClick={() => router.push("/home")}
        >
          {amount > 0 ? `Top up $${amount.toLocaleString("en-AU")}` : "Enter amount"}
        </Button>
      </div>
    </Screen>
  );
}
