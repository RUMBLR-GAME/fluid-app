"use client";

import { Screen, Header } from "@/components/layout/Screen";
import { Avatar, Eyebrow } from "@/components/display";
import { Button, Card, Divider } from "@/components/actions";
import { Repeat, Calendar, Plus } from "@/components/icons";
import { formatAUD } from "@/lib/utils";

const SCHEDULED = [
  {
    id: "s1",
    name: "Mum",
    handle: "mum",
    amount: 200,
    cadence: "Every Friday",
    next: "this Friday",
  },
  {
    id: "s2",
    name: "Spotify",
    handle: "spotify",
    amount: 14.99,
    cadence: "Monthly",
    next: "in 12 days",
  },
];

export default function ScheduledPage() {
  return (
    <Screen>
      <Header title="Scheduled" />

      <div className="px-5 mt-2 flex-1">
        <Eyebrow className="block mb-2.5 px-1">UPCOMING</Eyebrow>
        <Card>
          {SCHEDULED.map((s, i) => (
            <div key={s.id}>
              <div className="flex items-center gap-3 px-4 py-3.5">
                <Avatar name={s.name} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="t-base text-white truncate">{s.name}</div>
                  <div className="t-sm text-white/45 truncate">
                    {s.cadence} · Next {s.next}
                  </div>
                </div>
                <span className="t-base font-semibold tabular text-white">
                  {formatAUD(s.amount)}
                </span>
              </div>
              {i < SCHEDULED.length - 1 && <Divider />}
            </div>
          ))}
        </Card>

        {/* Empty state hint */}
        <p className="t-sm text-white/45 mt-4 px-1">
          Set up recurring sends — rent, subs, allowances. Cancel any time.
        </p>
      </div>

      <div className="px-5 pb-7 pt-4">
        <Button>
          <span className="inline-flex items-center gap-2">
            <Plus size="md" />
            New scheduled payment
          </span>
        </Button>
      </div>
    </Screen>
  );
}
