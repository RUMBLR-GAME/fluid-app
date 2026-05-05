"use client";

import { useRouter } from "next/navigation";
import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Card, Divider, ListRow } from "@/components/actions";
import {
  User,
  Shield,
  Bell,
  FileText,
  Help,
} from "@/components/icons";

export default function SettingsHubPage() {
  const router = useRouter();

  return (
    <Screen>
      <Header title="Settings" />

      <div className="px-5 mt-1">
        <Eyebrow className="block mb-3 px-1">ACCOUNT</Eyebrow>
        <Card>
          <ListRow
            icon={<User size="md" />}
            label="Personal details"
            showChevron
            onClick={() => router.push("/settings/account")}
          />
          <Divider />
          <ListRow
            icon={<Shield size="md" />}
            label="Security & privacy"
            showChevron
            onClick={() => router.push("/settings/security")}
          />
          <Divider />
          <ListRow
            icon={<Bell size="md" />}
            label="Notifications"
            showChevron
            onClick={() => router.push("/settings/notifications")}
          />
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-3 px-1">DOCUMENTS</Eyebrow>
        <Card>
          <ListRow
            icon={<FileText size="md" />}
            label="Tax & statements"
            description="Export, audit, ATO-ready"
            showChevron
            onClick={() => router.push("/tax")}
          />
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-3 px-1">SUPPORT</Eyebrow>
        <Card>
          <ListRow
            icon={<Help size="md" />}
            label="Help & contact"
            showChevron
            onClick={() => router.push("/settings/help")}
          />
        </Card>
      </div>

      <p className="t-eyebrow text-white/30 mt-9 mb-7 text-center">
        FLUID v1 · BUILT IN QUEENSLAND
      </p>
    </Screen>
  );
}
