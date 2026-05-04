"use client";

import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";
import { SolanaMark } from "@/components/brand/Logos";
import { useApp } from "@/lib/store";
import { getInitials } from "@/lib/mock/data";

export default function RequestPage() {
  const router = useRouter();
  const { user } = useApp();

  // Static dotted QR placeholder — real QR generated server-side later
  const QR = "M0 0h7v7H0zM10 0h1v1h-1zM12 0h1v1h2v-1h1v3h-1v1h-1v-1h-1v1h-1v-1h-1zM18 0h7v7h-7z";

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader
        title="Receive"
        rightSlot={
          <button className="text-sm font-semibold text-mint-glow">Share</button>
        }
        onBack={() => router.push("/home")}
      />

      {/* Profile header */}
      <div className="flex flex-col items-center px-6 pt-2">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint/10 text-mint-glow ring-1 ring-mint/20">
          <span className="text-xl font-bold">{user.initials}</span>
        </div>
        <h1 className="mt-3 text-[22px] font-bold tracking-head text-white">
          {user.name}
        </h1>
        <p className="text-sm text-white/55">@{user.handle}</p>
      </div>

      {/* QR card */}
      <div className="mx-6 mt-8 flex flex-col items-center rounded-3xl bg-white p-6">
        <div className="flex h-[240px] w-[240px] items-center justify-center rounded-2xl bg-mint-ink">
          {/* Stylised QR placeholder — for production we'd render a real QR */}
          <div className="grid h-[200px] w-[200px] grid-cols-12 grid-rows-12 gap-px">
            {Array.from({ length: 144 }).map((_, i) => {
              // Make corners look like QR finder patterns + sprinkle modules
              const row = Math.floor(i / 12);
              const col = i % 12;
              const corner =
                (row < 3 && col < 3) ||
                (row < 3 && col > 8) ||
                (row > 8 && col < 3);
              const center = (row > 4 && row < 7) && (col > 4 && col < 7);
              const filled = corner || center || ((i * 13) % 7) < 3;
              return (
                <div
                  key={i}
                  className={filled ? "bg-mint" : "bg-transparent"}
                />
              );
            })}
          </div>
        </div>
        <p className="mt-4 text-xs font-normal text-mint-ink/70">
          Scan to send {user.firstName} money
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <SolanaMark className="h-3 w-3.5" />
          <Eyebrow className="text-mint-ink/55">SETTLES INSTANTLY ON SOLANA</Eyebrow>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid grid-cols-3 gap-2 px-6">
        {["Copy link", "Share QR", "Message"].map((label) => (
          <button
            key={label}
            className="flex h-[83px] flex-col items-center justify-center gap-2 rounded-xl bg-white/[0.03] px-2 transition-colors hover:bg-white/[0.06]"
          >
            <div className="affordance-mint flex h-7 w-7 items-center justify-center rounded-full" />
            <span className="text-xs font-semibold text-white/85">{label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto px-6 pb-8 pt-8 text-center">
        <p className="text-sm text-white/55">
          Or share your handle:{" "}
          <span className="font-semibold text-white">@{user.handle}</span>
        </p>
      </div>
    </main>
  );
}
