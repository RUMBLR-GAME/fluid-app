"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Avatar, Eyebrow } from "@/components/display";
import { Search, Plus } from "@/components/icons";
import { useApp } from "@/lib/store";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export default function SendRecipientPage() {
  const router = useRouter();
  const { contacts, setSendRecipient } = useApp();
  const [query, setQuery] = useState("");

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.handle.toLowerCase().includes(query.toLowerCase())
  );
  const recent = filtered.filter((c) => c.recent);
  const all = filtered.filter((c) => !c.recent);

  const showNewHandle =
    query.startsWith("@") && query.length >= 4 && filtered.length === 0;

  return (
    <Screen>
      <Header title="Send to" onBack={() => router.push("/home")} />

      {/* Search */}
      <div className="px-5 mt-1">
        <div className="flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2.5">
          <Search size="sm" className="text-white/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or @handle"
            className="flex-1 bg-transparent t-base text-white placeholder:text-white/40 focus:outline-none"
            autoFocus
          />
        </div>
      </div>

      {/* New handle suggestion */}
      {showNewHandle && (
        <div className="px-5 mt-4">
          <button
            onClick={() => {
              track("send_started", { recipient_type: "new_handle" });
              setSendRecipient({
                id: `new_${Date.now()}`,
                name: query.slice(1),
                handle: query.slice(1),
                recent: false,
              });
              router.push("/send/amount");
            }}
            className="w-full flex items-center gap-3 rounded-md bg-mint/[0.06] border border-mint/15 p-3 row-tap"
          >
            <span className="affordance flex h-11 w-11 items-center justify-center rounded-full">
              <Plus size="md" className="text-mint-glow" />
            </span>
            <div className="flex-1 min-w-0 text-left">
              <div className="t-base text-white">Send to {query}</div>
              <div className="t-sm text-white/45">They&apos;ll be invited to Fluid</div>
            </div>
          </button>
        </div>
      )}

      {/* Recents — horizontal scroll for top recipients */}
      {recent.length > 0 && (
        <div className="mt-6">
          <Eyebrow className="block mb-3 px-5">RECENT</Eyebrow>
          <div className="flex gap-4 px-5 overflow-x-auto no-scrollbar pb-1">
            {recent.slice(0, 6).map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  track("send_started", { recipient_type: "contact" });
                  setSendRecipient(c);
                  router.push("/send/amount");
                }}
                className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
              >
                <Avatar name={c.name} size="lg" />
                <span className="t-sm font-semibold text-white text-center max-w-[68px] truncate">
                  {c.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* All contacts list */}
      {all.length > 0 && (
        <div className="mt-6 flex-1 overflow-y-auto no-scrollbar pb-5">
          <Eyebrow className="block mb-2 px-5">ALL CONTACTS</Eyebrow>
          <ul className="px-3">
            {all.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => {
                  track("send_started", { recipient_type: "contact" });
                  setSendRecipient(c);
                  router.push("/send/amount");
                }}
                  className="w-full flex items-center gap-3 rounded-md px-2 py-3.5 row-tap"
                >
                  <Avatar name={c.name} size="md" />
                  <div className="flex-1 min-w-0 text-left">
                    <div className="t-base text-white truncate">{c.name}</div>
                    <div className="t-sm text-white/45 truncate">@{c.handle}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {filtered.length === 0 && !showNewHandle && (
        <div className="flex flex-1 items-center justify-center px-5">
          <p className="t-sm text-white/45">No contacts match.</p>
        </div>
      )}
    </Screen>
  );
}
