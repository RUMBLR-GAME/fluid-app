"use client";

import { useState } from "react";
import { Screen, Header } from "@/components/layout/Screen";
import { useApp } from "@/lib/store";
import { AUDDCard } from "@/components/display/AUDDCard";
import { ListRow, Card, Divider, ActionTile } from "@/components/actions";
import { ConfirmSheet } from "@/components/sheet";
import {
  Snowflake,
  Eye,
  Lock,
  ChevronRight,
} from "@/components/icons";
import { ApplePayMark, GooglePayMark, PoweredBySolana } from "@/components/brand/marks";
import { Eyebrow } from "@/components/display";
import { track } from "@/lib/analytics";

export default function CardPage() {
  const { user, cardFrozen, setCardFrozen } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <Screen withTabBar>
      <Header title="Card" hideBack />

      <div className="px-5 mt-2">
        <AUDDCard
          holder={user.name}
          variant={cardFrozen ? "frozen" : "default"}
        />
      </div>

      {/* Action row */}
      <div className="px-5 mt-7 grid grid-cols-3 gap-3">
        <ActionTile icon={<Eye size="md" />} label="Show details" />
        <ActionTile
          icon={<Snowflake size="md" />}
          label={cardFrozen ? "Unfreeze" : "Freeze"}
          onClick={() => setConfirmOpen(true)}
        />
        <ActionTile icon={<Lock size="md" />} label="Limits" />
      </div>

      {/* Apple Pay / Google Pay */}
      <div className="px-5 mt-8">
        <Eyebrow className="block mb-2.5 px-1">ADD TO WALLET</Eyebrow>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => track("card_apple_pay_tapped")}
            className="flex h-12 items-center justify-center rounded-md bg-white text-black active:scale-[0.98] transition-transform"
          >
            <ApplePayMark className="h-6 w-auto" />
          </button>
          <button
            onClick={() => track("card_google_pay_tapped")}
            className="flex h-12 items-center justify-center rounded-md bg-white text-black active:scale-[0.98] transition-transform"
          >
            <GooglePayMark className="h-5 w-auto" />
          </button>
        </div>
      </div>

      {/* Manage */}
      <div className="px-5 mt-8">
        <Eyebrow className="block mb-2.5 px-1">MANAGE</Eyebrow>
        <Card>
          <ListRow label="Spending limit" value="$5,000" showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="International payments" value="On" showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="Online purchases" value="On" showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="Replace card" showChevron onClick={() => {}} />
        </Card>
      </div>

      <div className="mt-auto pb-7 pt-10 flex justify-center">
        <PoweredBySolana />
      </div>

      <ConfirmSheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          track("card_freeze_toggled", { now_frozen: !cardFrozen });
          setCardFrozen(!cardFrozen);
        }}
        title={cardFrozen ? "Unfreeze your card?" : "Freeze your card?"}
        description={
          cardFrozen
            ? "Your card will work normally. Online, in-store, contactless."
            : "Stops all card payments instantly. You can still send and receive in the app. Unfreeze any time."
        }
        confirmLabel={cardFrozen ? "Unfreeze card" : "Freeze card"}
        icon={
          <div className="affordance flex h-14 w-14 items-center justify-center rounded-full">
            <Snowflake size="lg" className="text-mint-glow" />
          </div>
        }
      />
    </Screen>
  );
}
