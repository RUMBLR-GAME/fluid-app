"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow, PrimaryCTA } from "@/components/ui/atoms";

export default function VerifyPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const valid = code.length === 6;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Verify" />

      <div className="flex-1 px-6 pt-4">
        <Eyebrow>WE SENT YOU A CODE</Eyebrow>
        <h1 className="mt-2 text-[28px] font-bold tracking-hero text-white">
          Enter the 6-digit code.
        </h1>
        <p className="mt-2 text-sm text-white/55">Sent to your number just now.</p>

        <div className="mt-10 flex justify-center">
          <input
            ref={inputRef}
            value={code}
            onChange={(e) =>
              setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            inputMode="numeric"
            className="w-[280px] bg-transparent text-center text-[48px] font-bold tabular tracking-[0.4em] text-white placeholder:text-white/30 focus:outline-none"
            placeholder="––––––"
          />
        </div>

        <div className="mt-6 text-center">
          <button className="text-sm font-semibold text-mint-glow hover:text-mint">
            Resend code
          </button>
        </div>
      </div>

      <div className="px-6 pb-8">
        <PrimaryCTA
          disabled={!valid}
          onClick={() => router.push("/onboarding/details")}
        >
          Continue
        </PrimaryCTA>
      </div>
    </main>
  );
}
