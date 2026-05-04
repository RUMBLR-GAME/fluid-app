"use client";

import { useRouter } from "next/navigation";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";

export default function AccountPage() {
  const router = useRouter();
  const { user } = useApp();

  const ROWS = [
    { label: "Full name", value: user.name },
    { label: "Handle", value: `@${user.handle}` },
    { label: "Email", value: "hannah@example.com" },
    { label: "Phone", value: "+61 412 345 678" },
    { label: "Address", value: "Brisbane, QLD" },
    { label: "ID verified", value: "✓ Confirmed" },
  ];

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Personal details" onBack={() => router.push("/profile")} />

      <div className="px-6 pt-2">
        <h1 className="text-[28px] font-bold tracking-hero text-white">
          Your account
        </h1>
      </div>

      <div className="mt-8 px-6">
        <Eyebrow className="mb-3 block">DETAILS</Eyebrow>
        <ul className="overflow-hidden rounded-2xl bg-white/[0.03]">
          {ROWS.map((row, i) => (
            <li
              key={row.label}
              className={
                i > 0
                  ? "flex items-center justify-between border-t border-white/[0.05] px-4 py-4"
                  : "flex items-center justify-between px-4 py-4"
              }
            >
              <span className="text-sm font-semibold text-white/55">
                {row.label}
              </span>
              <span className="text-sm font-semibold text-white">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
