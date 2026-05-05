"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";

export default function OnboardingPhonePage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  return (
    <Screen>
      <Header title="" />

      <div className="px-5 mt-1">
        <Eyebrow>STEP 1 OF 4</Eyebrow>
        <h1 className="t-h1 text-white mt-2">What&apos;s your number?</h1>
        <p className="t-base text-white/65 mt-3">
          We&apos;ll send a code to verify it&apos;s really you.
        </p>
      </div>

      <div className="px-5 mt-9">
        <div className="flex items-center gap-2.5 rounded-md surface-1 px-4 py-3.5">
          <span className="t-base text-white/65">🇦🇺 +61</span>
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))}
            placeholder="4·· ··· ···"
            className="flex-1 bg-transparent t-base text-white placeholder:text-white/35 focus:outline-none tabular"
            autoFocus
          />
        </div>
      </div>

      <div className="mt-auto px-5 pb-7">
        <Button
          disabled={phone.length < 9}
          onClick={() => router.push("/onboarding/verify")}
        >
          Send code
        </Button>
      </div>
    </Screen>
  );
}
