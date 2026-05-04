"use client";

import { useState } from "react";
import { Snowflake, Eye, Apple } from "lucide-react";
import { useApp } from "@/lib/store";
import { AUDDCard } from "@/components/ui/AUDDCard";
import { ActionButton, Eyebrow } from "@/components/ui/atoms";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { PoweredBySolana } from "@/components/brand/Logos";

export default function CardPage() {
  const { user, cardFrozen, setCardFrozen } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <div className="flex h-[60px] items-center justify-center">
        <h1 className="text-[17px] font-semibold text-white">Card</h1>
      </div>

      <div className="mt-4 px-6">
        <AUDDCard holder={user.name} variant={cardFrozen ? "frozen" : "default"} />
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 px-6">
        <ActionButton icon={Eye} label="Details" />
        <ActionButton
          icon={Snowflake}
          label={cardFrozen ? "Unfreeze" : "Freeze"}
          onClick={() => setConfirmOpen(true)}
        />
        <ActionButton icon={Apple} label="Apple Pay" />
      </div>

      <div className="mt-10 px-6">
        <Eyebrow>MANAGE</Eyebrow>
        <ul className="mt-3 divide-y divide-white/[0.06] rounded-2xl bg-white/[0.03]">
          {[
            { label: "Spending limit", value: "$5,000" },
            { label: "International payments", value: "On" },
            { label: "Online purchases", value: "On" },
            { label: "Replace card", value: "" },
          ].map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between px-4 py-4 text-sm"
            >
              <span className="font-semibold text-white/85">{row.label}</span>
              <span className="text-white/55">{row.value}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pb-6 pt-12">
        <PoweredBySolana />
      </div>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setCardFrozen(!cardFrozen)}
        title={cardFrozen ? "Unfreeze your card?" : "Freeze your card?"}
        description={
          cardFrozen
            ? "Your card will work normally again. Online, in-store, and contactless."
            : "Stops all card payments instantly. You can still send and receive in the app. Unfreeze any time."
        }
        confirmLabel={cardFrozen ? "Unfreeze card" : "Freeze card"}
        icon={
          <div className="affordance-mint flex h-14 w-14 items-center justify-center rounded-full">
            <Snowflake size={26} className="text-mint-glow" />
          </div>
        }
      />
    </main>
  );
}
