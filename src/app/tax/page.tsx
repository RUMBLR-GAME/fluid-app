"use client";

import { useRouter } from "next/navigation";
import { Download, FileText } from "lucide-react";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";
import { SolanaMark } from "@/components/brand/Logos";

const STATEMENTS = [
  { period: "FY 2025-26 (current)", txCount: 47, value: 4280 },
  { period: "FY 2024-25", txCount: 312, value: 28600 },
  { period: "FY 2023-24", txCount: 189, value: 19400 },
];

export default function TaxPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Tax & statements" onBack={() => router.back()} />

      <div className="px-6 pt-2">
        <h1 className="text-[28px] font-bold tracking-hero text-white">
          Statements
        </h1>
        <p className="mt-1 text-sm text-white/55">
          Every transaction. Auditable on-chain. Tax-ready.
        </p>
      </div>

      <div className="mt-8 flex-1 px-6 pb-4">
        <Eyebrow className="mb-3 block">FINANCIAL YEARS</Eyebrow>
        <ul className="flex flex-col gap-2">
          {STATEMENTS.map((s) => (
            <li
              key={s.period}
              className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-4"
            >
              <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
                <FileText size={18} className="text-mint-glow" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white/90">
                  {s.period}
                </div>
                <div className="truncate text-xs text-white/55">
                  {s.txCount} transactions
                </div>
              </div>
              <button className="flex h-8 w-8 items-center justify-center rounded-full text-white/55 hover:bg-white/[0.05] hover:text-white">
                <Download size={16} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* On-chain proof footer */}
      <div className="border-t border-white/[0.06] px-6 py-6">
        <div className="flex items-center justify-center gap-2">
          <SolanaMark className="h-3 w-3.5" />
          <Eyebrow>ON-CHAIN PROOF · POWERED BY SOLANA</Eyebrow>
        </div>
        <p className="mt-3 text-center text-xs leading-relaxed text-white/50">
          Every transaction is verifiable on Solana mainnet. Your statements
          reference the underlying signatures so an accountant can audit them
          independently.
        </p>
      </div>
    </main>
  );
}
