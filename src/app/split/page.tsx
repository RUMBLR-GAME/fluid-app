"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { ScreenHeader, Eyebrow, Counter, PrimaryCTA } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";
import { getInitials, type Contact } from "@/lib/mock/data";
import { formatAUD } from "@/lib/utils";

export default function SplitBillPage() {
  const router = useRouter();
  const { contacts } = useApp();
  const [total, setTotal] = useState("60.00");
  const [selected, setSelected] = useState<Contact[]>([]);

  function toggle(c: Contact) {
    setSelected((prev) =>
      prev.find((x) => x.id === c.id)
        ? prev.filter((x) => x.id !== c.id)
        : [...prev, c]
    );
  }

  const totalNum = parseFloat(total) || 0;
  const splitCount = selected.length + 1; // include yourself
  const perPerson = splitCount > 0 ? totalNum / splitCount : 0;
  const ready = totalNum > 0 && selected.length > 0;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Split bill" onBack={() => router.push("/home")} />

      {/* Total amount */}
      <div className="flex flex-col items-center px-6 pt-2">
        <Eyebrow>TOTAL AMOUNT</Eyebrow>
        <div className="mt-3 flex items-baseline">
          <Counter className="text-[36px]">$</Counter>
          <input
            value={total}
            onChange={(e) =>
              setTotal(e.target.value.replace(/[^0-9.]/g, "").slice(0, 8))
            }
            inputMode="decimal"
            className="w-auto bg-transparent text-[64px] font-bold tabular tracking-hero text-white focus:outline-none"
            style={{ width: `${Math.max(total.length, 1)}ch` }}
          />
        </div>
      </div>

      {/* Per-person split */}
      {ready && (
        <div className="mx-6 mt-6 flex items-center justify-between rounded-2xl bg-mint/[0.06] p-4 ring-1 ring-mint/20">
          <div>
            <Eyebrow className="block">PER PERSON</Eyebrow>
            <Counter className="mt-1 block text-[28px]">
              {formatAUD(perPerson)}
            </Counter>
          </div>
          <p className="text-xs text-white/55">
            Split {splitCount} ways
            <br />
            (incl. you)
          </p>
        </div>
      )}

      {/* Contact picker */}
      <div className="mt-6 flex-1 overflow-y-auto px-6 pb-4 no-scrollbar">
        <Eyebrow className="mb-3 block">SPLIT WITH</Eyebrow>
        <ul className="flex flex-col gap-1">
          {contacts.map((c) => {
            const isSelected = !!selected.find((x) => x.id === c.id);
            return (
              <li key={c.id}>
                <button
                  onClick={() => toggle(c)}
                  className="flex w-full items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-white/[0.03]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/70">
                    {getInitials(c.name)}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-white/90">
                      {c.name}
                    </div>
                    <div className="text-xs text-white/55">@{c.handle}</div>
                  </div>
                  <div
                    className={
                      isSelected
                        ? "flex h-6 w-6 items-center justify-center rounded-full bg-mint text-mint-ink"
                        : "h-6 w-6 rounded-full border border-white/20"
                    }
                  >
                    {isSelected && <Check size={14} strokeWidth={3} />}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-6 pb-8">
        <PrimaryCTA disabled={!ready} onClick={() => router.push("/home")}>
          {ready
            ? `Request ${formatAUD(perPerson)} from ${selected.length}`
            : "Pick people to split with"}
        </PrimaryCTA>
      </div>
    </main>
  );
}
