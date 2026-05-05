"use client";

import { Screen, Header } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Card, Divider, ListRow } from "@/components/actions";
import { Message, Mail, Phone, BookOpen, Help, Shield } from "@/components/icons";

export default function HelpPage() {
  return (
    <Screen>
      <Header title="Help & contact" />

      <div className="px-5 mt-2">
        <Eyebrow className="block mb-2.5 px-1">CONTACT</Eyebrow>
        <Card>
          <ListRow
            icon={<Message size="md" />}
            label="Live chat"
            description="Real humans, 7am – 11pm AEST"
            showChevron
            onClick={() => {}}
          />
          <Divider />
          <ListRow
            icon={<Mail size="md" />}
            label="Email"
            description="hi@fluid.au · within 4 hours"
            showChevron
            onClick={() => {}}
          />
          <Divider />
          <ListRow
            icon={<Phone size="md" />}
            label="Call us"
            description="1800 FLUID · weekdays 9-6"
            showChevron
            onClick={() => {}}
          />
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">SELF-SERVE</Eyebrow>
        <Card>
          <ListRow
            icon={<BookOpen size="md" />}
            label="Help centre"
            description="Articles & guides"
            showChevron
            onClick={() => {}}
          />
          <Divider />
          <ListRow
            icon={<Help size="md" />}
            label="FAQ"
            description="Common questions"
            showChevron
            onClick={() => {}}
          />
        </Card>
      </div>

      <div className="px-5 mt-7">
        <Eyebrow className="block mb-2.5 px-1">LEGAL</Eyebrow>
        <Card>
          <ListRow
            icon={<Shield size="md" />}
            label="Terms of service"
            showChevron
            onClick={() => {}}
          />
          <Divider />
          <ListRow
            icon={<Shield size="md" />}
            label="Privacy policy"
            showChevron
            onClick={() => {}}
          />
        </Card>
      </div>

      <p className="t-sm text-white/35 mt-9 text-center px-5">
        Fluid v0.5 · Built in Queensland
      </p>
      <div className="h-7" />
    </Screen>
  );
}
