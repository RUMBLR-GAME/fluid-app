"use client";

import { useRouter } from "next/navigation";
import { ScreenHeader } from "@/components/ui/atoms";

export default function ScanPage() {
  const router = useRouter();
  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Scan" onBack={() => router.push("/home")} />
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="aspect-square w-full max-w-[280px] rounded-2xl border-2 border-dashed border-mint/40 bg-mint/5" />
        <p className="mt-6 text-center text-sm text-white/55">
          Camera access required.{" "}
          <span className="block">Point at a Fluid QR to send instantly.</span>
        </p>
      </div>
    </main>
  );
}
