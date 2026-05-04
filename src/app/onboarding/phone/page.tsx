"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow, PrimaryCTA } from "@/components/ui/atoms";

export default function PhonePage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const valid = phone.replace(/\D/g, "").length >= 9;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Sign up" onBack={() => router.push("/welcome")} />

      <div className="flex-1 px-6 pt-4">
        <Eyebrow>YOUR MOBILE</Eyebrow>
        <h1 className="mt-2 text-[28px] font-bold tracking-hero text-white">
          What&apos;s your number?
        </h1>
        <p className="mt-2 text-sm text-white/55">
          We&apos;ll send a code to confirm it&apos;s you.
        </p>

        <div className="mt-8 flex items-center gap-3 rounded-xl bg-white/[0.05] px-4 py-4">
          <span className="text-base font-semibold text-white/55">+61</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            inputMode="tel"
            placeholder="412 345 678"
            className="flex-1 bg-transparent text-base font-semibold tabular text-white placeholder:text-white/40 focus:outline-none"
            autoFocus
          />
        </div>
      </div>

      <div className="px-6 pb-8">
        <PrimaryCTA
          disabled={!valid}
          onClick={() => router.push("/onboarding/verify")}
        >
          Continue
        </PrimaryCTA>
      </div>
    </main>
  );
}
