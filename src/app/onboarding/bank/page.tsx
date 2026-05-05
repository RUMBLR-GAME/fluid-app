"use client";

import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Button, Card, Divider, ListRow } from "@/components/actions";
import { Plus, Shield, Lock } from "@/components/icons";

const BANKS = [
  "Commonwealth Bank",
  "ANZ",
  "Westpac",
  "NAB",
  "ING",
  "Macquarie",
  "Bendigo Bank",
];

export default function BankPage() {
  const router = useRouter();

  return (
    <Screen>
      <Header title="" />

      <div className="px-5 mt-1">
        <Eyebrow>STEP 4 OF 4</Eyebrow>
        <h1 className="t-h1 text-white mt-2">Link your bank.</h1>
        <p className="t-base text-white/65 mt-3">
          Top up instantly. We never see your password — only the bank does.
        </p>
      </div>

      {/* Trust card */}
      <div className="px-5 mt-6">
        <Card>
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="affordance flex h-9 w-9 items-center justify-center rounded-full">
              <Shield size="sm" className="text-mint-glow" />
            </span>
            <span className="t-sm text-white/85 flex-1">
              Bank-grade encryption · CDR accredited
            </span>
          </div>
        </Card>
      </div>

      {/* Bank list */}
      <div className="px-5 mt-7 flex-1 overflow-y-auto no-scrollbar">
        <Eyebrow className="block mb-2.5 px-1">CHOOSE YOUR BANK</Eyebrow>
        <Card>
          {BANKS.map((b, i) => (
            <div key={b}>
              <ListRow
                label={b}
                showChevron
                onClick={() => router.push("/onboarding/all-set")}
              />
              {i < BANKS.length - 1 && <Divider />}
            </div>
          ))}
        </Card>
      </div>

      <div className="px-5 pb-7 pt-4">
        <Button variant="ghost" onClick={() => router.push("/onboarding/all-set")}>
          Skip for now
        </Button>
      </div>
    </Screen>
  );
}
