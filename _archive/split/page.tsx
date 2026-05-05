"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Avatar, Eyebrow, AmountDisplay } from "@/components/display";
import { Button, Card, ListRow, Divider } from "@/components/actions";
import { Plus, Check } from "@/components/icons";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function SplitPage() {
  const router = useRouter();
  const { user, contacts } = useApp();
  const [total, setTotal] = useState(120);
  const [selected, setSelected] = useState<string[]>([]);

  const peopleCount = selected.length + 1; // +1 for me
  const perPerson = peopleCount > 0 ? total / peopleCount : 0;

  function toggle(id: string) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  return (
    <Screen>
      <Header title="Split a bill" />

      {/* Total amount */}
      <div className="px-5 mt-2">
        <Eyebrow className="block mb-2 px-1">TOTAL BILL</Eyebrow>
        <Card>
          <div className="px-4 py-4 flex items-baseline gap-1.5">
            <span className="t-h3 text-white tabular">$</span>
            <input
              type="number"
              value={total}
              onChange={(e) => setTotal(Math.max(0, parseFloat(e.target.value) || 0))}
              className="flex-1 bg-transparent t-h1 text-white tabular focus:outline-none"
            />
          </div>
        </Card>
      </div>

      {/* Per-person summary */}
      {selected.length > 0 && (
        <div className="px-5 mt-5">
          <Card>
            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="t-sm text-white/55">Per person ({peopleCount} people)</span>
              <span className="t-h3 text-mint-glow tabular">
                ${perPerson.toFixed(2)}
              </span>
            </div>
          </Card>
        </div>
      )}

      {/* Contacts */}
      <div className="px-5 mt-7 flex-1 overflow-y-auto no-scrollbar pb-3">
        <Eyebrow className="block mb-2.5 px-1">SPLIT WITH</Eyebrow>
        <ul className="-mx-2">
          {contacts.map((c) => {
            const isSelected = selected.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  onClick={() => toggle(c.id)}
                  className="w-full flex items-center gap-3 rounded-md px-2 py-3.5 row-tap"
                >
                  <Avatar name={c.name} size="md" />
                  <div className="flex-1 min-w-0 text-left">
                    <div className="t-base text-white truncate">{c.name}</div>
                    <div className="t-sm text-white/45 truncate">@{c.handle}</div>
                  </div>
                  <div
                    className={cn(
                      "h-7 w-7 rounded-full flex items-center justify-center transition-colors",
                      isSelected
                        ? "bg-mint"
                        : "bg-white/[0.05] border border-white/15"
                    )}
                  >
                    {isSelected && <Check size="sm" className="text-mint-ink" />}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-5 pb-7 pt-3">
        <Button
          disabled={selected.length === 0 || total <= 0}
          onClick={() => router.push("/home")}
        >
          {selected.length > 0
            ? `Request $${perPerson.toFixed(2)} from ${selected.length}`
            : "Select people"}
        </Button>
      </div>
    </Screen>
  );
}
