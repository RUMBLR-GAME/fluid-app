"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow, Avatar } from "@/components/display";
import { Button } from "@/components/actions";
import { useApp } from "@/lib/store";
import { formatAUD, cn } from "@/lib/utils";
import { Backspace } from "@/components/icons";
import { track, amountBand } from "@/lib/analytics";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"];

export default function SendAmountPage() {
  const router = useRouter();
  const { sendFlow, setSendAmount, setSendNote, balance } = useApp();
  const [raw, setRaw] = useState("0");
  const [note, setNote] = useState(sendFlow.note);

  useEffect(() => {
    if (!sendFlow.recipient) router.push("/send");
  }, [sendFlow.recipient, router]);

  function press(k: string) {
    setRaw((prev) => {
      if (k === "del") return prev.length <= 1 ? "0" : prev.slice(0, -1);
      if (k === ".") {
        if (prev.includes(".")) return prev;
        return prev + ".";
      }
      const next = prev === "0" ? k : prev + k;
      if (next.includes(".")) {
        const [, dec] = next.split(".");
        if (dec && dec.length > 2) return prev;
      }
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
    <Screen>
      <Header title="Send" />

      {/* Recipient */}
      <div className="px-5 mt-1 flex items-center gap-3">
        <Avatar name={recipient.name} size="md" />
        <div>
          <div className="t-eyebrow text-mint-glow/70">SENDING TO</div>
          <div className="t-lg text-white mt-0.5">{recipient.name}</div>
        </div>
      </div>

      {/* Amount display */}
      <div className="flex flex-col items-center justify-center flex-1 px-5">
        <div className="flex items-baseline tabular">
          <span
            className={cn(
              "text-[36px] font-semibold",
              exceedsBalance ? "text-danger" : "text-white"
            )}
          >
            $
          </span>
          <span
            className={cn(
              "text-[72px] font-semibold leading-none",
              exceedsBalance ? "text-danger" : "text-white"
            )}
            style={{ letterSpacing: "-0.04em" }}
          >
            {raw.split(".")[0]}
          </span>
          {raw.includes(".") && (
            <span
              className={cn(
                "text-[36px] font-semibold",
                exceedsBalance ? "text-danger/60" : "text-white/60"
              )}
            >
              .{raw.split(".")[1] || ""}
            </span>
          )}
        </div>
        <p
          className={cn(
            "mt-2 t-sm",
            exceedsBalance ? "text-danger" : "text-white/45"
          )}
        >
          {exceedsBalance
            ? `Exceeds balance ${formatAUD(balance)}`
            : `${formatAUD(balance)} available`}
        </p>

        {/* Note */}
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What's it for?"
          className="mt-8 w-full max-w-[260px] bg-transparent text-center t-base text-white placeholder:text-white/35 focus:outline-none"
          maxLength={40}
        />
      </div>

      {/* Keypad */}
      <div className="px-3">
        <div className="grid grid-cols-3">
          {KEYS.map((k) => (
            <button
              key={k}
              onClick={() => press(k)}
              className="h-16 flex items-center justify-center text-[26px] font-semibold tabular text-white active:bg-white/[0.05] rounded-md transition-colors"
              style={{ letterSpacing: "-0.02em" }}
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

      {/* CTA */}
      <div className="px-5 pb-6 pt-2">
        <Button
          disabled={!ready}
          onClick={() => {
            track("send_amount_entered", { amount_band: amountBand(amount) });
            setSendAmount(amount);
            setSendNote(note);
            router.push("/send/confirm");
          }}
        >
          {ready ? `Send ${formatAUD(amount)}` : "Enter amount"}
        </Button>
      </div>
    </Screen>
  );
}
