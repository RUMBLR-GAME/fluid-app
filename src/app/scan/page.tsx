"use client";

import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Button } from "@/components/actions";
import { ScanQR, Image } from "@/components/icons";

export default function ScanPage() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Scan to send" />

      <div className="flex flex-1 flex-col items-center justify-center px-5">
        {/* Viewfinder */}
        <div className="relative w-[260px] h-[260px]">
          {/* Corners */}
          {[
            "top-0 left-0 border-t-2 border-l-2 rounded-tl-md",
            "top-0 right-0 border-t-2 border-r-2 rounded-tr-md",
            "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-md",
            "bottom-0 right-0 border-b-2 border-r-2 rounded-br-md",
          ].map((c, i) => (
            <div
              key={i}
              className={`absolute h-10 w-10 border-mint/80 ${c}`}
            />
          ))}
          {/* Centre icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <ScanQR size={64} className="text-white/20" strokeWidth={1.2} />
          </div>
        </div>

        <p className="t-base text-white/65 mt-7 text-center max-w-[260px]">
          Point your camera at a Fluid QR code to send instantly.
        </p>
      </div>

      <div className="px-5 pb-7 space-y-2">
        <Button variant="secondary">
          <span className="inline-flex items-center gap-2">
            <Image size="md" />
            From gallery
          </span>
        </Button>
        <Button variant="ghost" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </Screen>
  );
}
