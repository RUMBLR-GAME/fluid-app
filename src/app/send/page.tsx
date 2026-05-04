"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ScreenHeader, Eyebrow } from "@/components/ui/atoms";
import { useApp } from "@/lib/store";
import { getInitials } from "@/lib/mock/data";

export default function SendRecipientPage() {
  const router = useRouter();
  const { contacts, setSendRecipient } = useApp();
  const [query, setQuery] = useState("");

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.handle.toLowerCase().includes(query.toLowerCase())
  );

  const recent = filtered.filter((c) => c.recent);
  const all = filtered.filter((c) => !c.recent);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-black">
      <div className="h-[54px]" />
      <ScreenHeader title="Send" onBack={() => router.push("/home")} />

      <div className="px-6">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-4 py-3">
          <Search size={18} className="text-white/55" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or @handle"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
            autoFocus
          />
        </div>
      </div>

      {/* If query starts with @, offer to send to new handle */}
      {query.startsWith("@") && query.length >= 4 && filtered.length === 0 && (
        <div className="mt-4 px-6">
          <button
            onClick={() => {
              const newContact = {
                id: `new_${Date.now()}`,
                name: query.slice(1),
                handle: query.slice(1),
                recent: false,
              };
              setSendRecipient(newContact);
              router.push("/send/amount");
            }}
            className="flex w-full items-center gap-3 rounded-xl bg-mint/[0.06] px-4 py-3 ring-1 ring-mint/20 hover:bg-mint/[0.10]"
          >
            <div className="affordance-mint flex h-10 w-10 items-center justify-center rounded-full">
              <span className="text-base font-bold text-mint-glow">+</span>
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-semibold text-white">
                Send to {query}
              </div>
              <div className="text-xs text-white/55">New handle · they&apos;ll be invited</div>
            </div>
          </button>
        </div>
      )}

      <div className="mt-6 flex-1 overflow-y-auto px-6 pb-8 no-scrollbar">
        {recent.length > 0 && (
          <section className="mb-6">
            <Eyebrow className="mb-3 block">RECENT</Eyebrow>
            <ul className="flex flex-col gap-1">
              {recent.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      setSendRecipient(c);
                      router.push("/send/amount");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-white/[0.03]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/70">
                      {getInitials(c.name)}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm font-semibold text-white/90">
                        {c.name}
                      </div>
                      <div className="text-xs text-white/55">@{c.handle}</div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {all.length > 0 && (
          <section>
            <Eyebrow className="mb-3 block">ALL CONTACTS</Eyebrow>
            <ul className="flex flex-col gap-1">
              {all.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      setSendRecipient(c);
                      router.push("/send/amount");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-white/[0.03]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-sm font-bold text-white/70">
                      {getInitials(c.name)}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm font-semibold text-white/90">
                        {c.name}
                      </div>
                      <div className="text-xs text-white/55">@{c.handle}</div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
