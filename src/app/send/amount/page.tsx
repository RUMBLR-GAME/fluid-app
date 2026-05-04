"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Delete } from "lucide-react";
import { ScreenHeader, Eyebrow, Counter, PrimaryCTA } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";
import { getInitials } from "@/lib/mock/data";
import { cn, formatAUD } from "@/lib/utils";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"];

export default function SendAmountPage() {
  const router = useRouter();
  const { sendFlow, setSendAmount, setSendNote, balance } = useApp();
  const [raw, setRaw] = useState("0");
  const [note, setNote] = useState(sendFlow.note);

  useEffect(() => {
    if (!sendFlow.recipient) {
      router.push("/send");
    }
  }, [sendFlow.recipient, router]);

  function press(k: string) {
    setRaw((prev) => {
      if (k === "del") return prev.length <= 1 ? "0" : prev.slice(0, -1);
      if (k === ".") {
        if (prev.includes(".")) return prev;
        return prev + ".";
      }
      // digit
      const next = prev === "0" ? k : prev + k;
      // Limit to 2 decimal places
      if (next.includes(".")) {
        const [, dec] = next.split(".");
        if (dec && dec.length > 2) return prev;
      }
      // Cap at 8 chars total (avoid runaway)
      if (next.length > 8) return prev;
      return next;
    });
  }

  const amount = parseFloat(raw) || 0;
  const exceedsBalance = amount > balance;
  const ready = amount > 0 && !exceedsBalance;

  const recipient = sendFlow.recipient;
  if (!recipient) return null;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Send" />

      {/* Recipient */}
      <div className="flex flex-col items-center px-6">
        <Eyebrow>SENDING TO</Eyebrow>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/80">
            {getInitials(recipient.name)}
          </div>
          <div>
            <div className="text-[22px] font-bold tracking-head text-white">
              {recipient.name}
            </div>
            <div className="text-sm text-white/55">@{recipient.handle}</div>
          </div>
        </div>
      </div>

      {/* Amount display */}
      <div className="flex flex-col items-center px-6 py-8">
        <div className="flex items-baseline">
          <Counter className={cn("text-[48px]", exceedsBalance && "text-red-400")}>$</Counter>
          <Counter className={cn("text-[64px] leading-none", exceedsBalance && "text-red-400")}>
            {raw.split(".")[0]}
          </Counter>
          {raw.includes(".") && (
            <Counter className={cn("text-[48px] text-white/55", exceedsBalance && "text-red-400/70")}>
              .{raw.split(".")[1] || ""}
            </Counter>
          )}
        </div>
        <p className={cn("mt-2 text-sm", exceedsBalance ? "text-red-400" : "text-white/55")}>
          {exceedsBalance
            ? `Exceeds balance of ${formatAUD(balance)}`
            : `Available ${formatAUD(balance)}`}
        </p>
      </div>

      {/* Note */}
      <div className="px-6">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note (brunch?)"
          className="w-full bg-transparent text-center text-sm font-normal text-white placeholder:text-white/55 focus:outline-none"
          maxLength={40}
        />
      </div>

      {/* Keypad */}
      <div className="mt-auto px-6">
        <div className="grid grid-cols-3 gap-2">
          {KEYS.map((k) => (
            <button
              key={k}
              onClick={() => press(k)}
              className="flex h-14 items-center justify-center rounded-xl text-[28px] font-bold tabular tracking-hero text-white transition-colors hover:bg-white/[0.04]"
            >
              {k === "del" ? <Delete size={22} className="text-white/70" /> : k}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-4">
        <PrimaryCTA
          disabled={!ready}
          onClick={() => {
            setSendAmount(amount);
            setSendNote(note);
            router.push("/send/confirm");
          }}
        >
          {ready ? `Send ${formatAUD(amount)}` : "Enter amount"}
        </PrimaryCTA>
      </div>
    </main>
  );
}
