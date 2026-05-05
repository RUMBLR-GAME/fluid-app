"use client";

import { Screen, Header } from "@/components/layout/Screen";
import { Avatar, Eyebrow } from "@/components/display";
import { Card, Divider, ListRow } from "@/components/actions";
import { useApp } from "@/lib/store";

export default function AccountPage() {
  const { user } = useApp();

  return (
    <Screen>
      <Header title="Personal details" />

      <div className="px-5 mt-2 flex flex-col items-center">
        <Avatar name={user.name} size="xl" tone="mint" />
        <p className="t-sm text-mint-glow mt-3 active:opacity-70 cursor-pointer">
          Change photo
        </p>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">DETAILS</Eyebrow>
        <Card>
          <ListRow label="Name" value={user.name} showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="Handle" value={`@${user.handle}`} showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="Email" value="hannah@example.com" showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="Phone" value="+61 4·· ··· 482" showChevron onClick={() => {}} />
          <Divider />
          <ListRow label="Date of birth" value="08 Mar 1995" showChevron onClick={() => {}} />
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">ADDRESS</Eyebrow>
        <Card>
          <ListRow label="Home" value="Brisbane, QLD" showChevron onClick={() => {}} />
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">VERIFICATION</Eyebrow>
        <Card>
          <ListRow
            label="Identity"
            value="Verified"
            description="Driver licence · 14 Mar 2025"
            onClick={() => {}}
          />
        </Card>
      </div>
    </Screen>
  );
}
