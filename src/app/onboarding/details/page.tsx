"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow, PrimaryCTA } from "@/components/ui/atoms";

export default function DetailsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const valid = name.trim().length >= 2 && handle.trim().length >= 3;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="About you" />

      <div className="flex-1 px-6 pt-4">
        <Eyebrow>WHO ARE YOU?</Eyebrow>
        <h1 className="mt-2 text-[28px] font-bold tracking-hero text-white">
          Pick a name and handle.
        </h1>

        <div className="mt-8 space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-white/55">
              Full name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Hannah Wright"
              className="w-full rounded-xl bg-white/[0.05] px-4 py-4 text-base font-semibold text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-mint/40"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold text-white/55">
              Handle
            </label>
            <div className="flex items-center gap-2 rounded-xl bg-white/[0.05] px-4 py-4">
              <span className="text-base font-semibold text-white/55">@</span>
              <input
                value={handle}
                onChange={(e) =>
                  setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))
                }
                placeholder="hannah"
                className="flex-1 bg-transparent text-base font-semibold text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
            <p className="mt-2 text-xs text-white/55">
              Your mates will use this to find you.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <PrimaryCTA
          disabled={!valid}
          onClick={() => router.push("/onboarding/bank")}
        >
          Continue
        </PrimaryCTA>
      </div>
    </main>
  );
}
