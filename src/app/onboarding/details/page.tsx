"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";

export default function DetailsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");

  return (
    <Screen>
      <Header title="" />

      <div className="px-5 mt-1">
        <Eyebrow>STEP 3 OF 4</Eyebrow>
        <h1 className="t-h1 text-white mt-2">A bit about you.</h1>
        <p className="t-base text-white/65 mt-3">
          So friends can find you instantly.
        </p>
      </div>

      <div className="px-5 mt-7 space-y-3">
        <div className="rounded-md surface-1 px-4 py-3.5">
          <div className="t-eyebrow text-white/40 mb-1">FULL NAME</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hannah Wright"
            className="w-full bg-transparent t-base text-white placeholder:text-white/35 focus:outline-none"
            autoFocus
          />
        </div>
        <div className="rounded-md surface-1 px-4 py-3.5">
          <div className="t-eyebrow text-white/40 mb-1">HANDLE</div>
          <div className="flex items-center gap-1">
            <span className="t-base text-white/65">@</span>
            <input
              value={handle}
              onChange={(e) =>
                setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20))
              }
              placeholder="hannah"
              className="flex-1 bg-transparent t-base text-white placeholder:text-white/35 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <p className="t-sm text-white/45 mt-3 px-5">
        Your handle is how friends send you AUDD. Letters and numbers only.
      </p>

      <div className="mt-auto px-5 pb-7">
        <Button
          disabled={!name || handle.length < 3}
          onClick={() => router.push("/onboarding/bank")}
        >
          Continue
        </Button>
      </div>
    </Screen>
  );
}
