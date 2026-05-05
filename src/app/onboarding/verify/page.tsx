"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";

export default function VerifyPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <Screen>
      <Header title="" />

      <div className="px-5 mt-1">
        <Eyebrow>STEP 2 OF 4</Eyebrow>
        <h1 className="t-h1 text-white mt-2">Check your messages.</h1>
        <p className="t-base text-white/65 mt-3">
          We sent a 6-digit code to your number.
        </p>
      </div>

      <div className="px-5 mt-9">
        <div className="relative">
          <input
            ref={ref}
            type="tel"
            inputMode="numeric"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className="absolute inset-0 opacity-0"
          />
          <div className="flex justify-between gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`h-14 flex-1 rounded-md flex items-center justify-center transition-colors ${
                  code.length === i
                    ? "bg-white/[0.06] ring-1 ring-mint"
                    : "bg-white/[0.04]"
                }`}
              >
                <span className="t-h2 tabular text-white">
                  {code[i] || ""}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button className="t-sm text-mint-glow font-semibold mt-5 active:opacity-70">
          Resend code
        </button>
      </div>

      <div className="mt-auto px-5 pb-7">
        <Button
          disabled={code.length < 6}
          onClick={() => router.push("/onboarding/details")}
        >
          Continue
        </Button>
      </div>
    </Screen>
  );
}
