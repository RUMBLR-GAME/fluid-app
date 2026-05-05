"use client";

import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Card, Divider, ListRow } from "@/components/actions";
import { Download, FileText, Scale } from "@/components/icons";
import { PoweredBySolana } from "@/components/brand/marks";

const STATEMENTS = [
  { id: "s1", label: "FY 2025-26", description: "Year-to-date", value: "Download" },
  { id: "s2", label: "FY 2024-25", description: "Tax year complete", value: "Download" },
];

export default function TaxPage() {
  return (
    <Screen>
      <Header title="Tax & statements" />

      <div className="px-5 mt-2 flex-1">
        <Eyebrow className="block mb-2.5 px-1">STATEMENTS</Eyebrow>
        <Card>
          {STATEMENTS.map((s, i) => (
            <div key={s.id}>
              <ListRow
                icon={<FileText size="md" />}
                label={s.label}
                description={s.description}
                value={s.value}
                onClick={() => {}}
              />
              {i < STATEMENTS.length - 1 && <Divider />}
            </div>
          ))}
        </Card>

        <Eyebrow className="block mt-7 mb-2.5 px-1">ON-CHAIN AUDIT</Eyebrow>
        <Card>
          <ListRow
            icon={<Download size="md" />}
            label="Export all transactions"
            description="CSV with TX hashes for ATO"
            onClick={() => {}}
            showChevron
          />
          <Divider />
          <ListRow
            icon={<Scale size="md" />}
            label="Cost basis report"
            description="FIFO accounting, capital gains"
            onClick={() => {}}
            showChevron
          />
        </Card>

        <p className="t-sm text-white/55 mt-4 px-1 leading-relaxed">
          Every Fluid transaction is verifiable on Solana. Statements include
          the TX hash so accountants can independently audit.
        </p>
      </div>

      <div className="pt-9 pb-6 flex justify-center">
        <PoweredBySolana />
      </div>
    </Screen>
  );
}
