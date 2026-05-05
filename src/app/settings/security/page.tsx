"use client";

import { useState } from "react";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Card, Divider, ListRow } from "@/components/actions";
import { ScanFace, Lock, Key, Smartphone, Shield } from "@/components/icons";
import { PoweredBySolana } from "@/components/brand/marks";
import { cn } from "@/lib/utils";

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-7 w-12 rounded-full transition-colors",
        on ? "bg-mint" : "bg-white/15"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform shadow",
          on && "translate-x-5"
        )}
      />
    </button>
  );
}

export default function SecurityPage() {
  const [bio, setBio] = useState(true);
  const [pin, setPin] = useState(true);
  const [twofa, setTwofa] = useState(false);

  return (
    <Screen>
      <Header title="Security" />

      <div className="px-5 mt-2">
        <Eyebrow className="block mb-2.5 px-1">UNLOCK</Eyebrow>
        <Card>
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="affordance flex h-10 w-10 items-center justify-center rounded-full">
              <ScanFace size="md" className="text-mint-glow" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="t-base text-white">Face ID</div>
              <div className="t-sm text-white/55">Required to open Fluid</div>
            </div>
            <Toggle on={bio} onChange={setBio} />
          </div>
          <Divider />
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="affordance flex h-10 w-10 items-center justify-center rounded-full">
              <Lock size="md" className="text-mint-glow" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="t-base text-white">PIN code</div>
              <div className="t-sm text-white/55">Backup unlock method</div>
            </div>
            <Toggle on={pin} onChange={setPin} />
          </div>
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">EXTRA PROTECTION</Eyebrow>
        <Card>
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="affordance flex h-10 w-10 items-center justify-center rounded-full">
              <Key size="md" className="text-mint-glow" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="t-base text-white">Two-factor authentication</div>
              <div className="t-sm text-white/55">SMS + authenticator</div>
            </div>
            <Toggle on={twofa} onChange={setTwofa} />
          </div>
          <Divider />
          <ListRow
            icon={<Smartphone size="md" />}
            label="Trusted devices"
            description="2 devices signed in"
            showChevron
            onClick={() => {}}
          />
          <Divider />
          <ListRow
            icon={<Shield size="md" />}
            label="Login history"
            description="View recent sessions"
            showChevron
            onClick={() => {}}
          />
        </Card>
      </div>

      <div className="pt-9 pb-6 flex justify-center">
        <PoweredBySolana />
      </div>
    </Screen>
  );
}
