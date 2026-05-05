"use client";

import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { Eyebrow } from "@/components/display";
import { Button } from "@/components/actions";

export default function NotFound() {
  return (
    <Screen>
      <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <Eyebrow tone="muted">404</Eyebrow>
        <h1 className="t-h1 text-white mt-3">Nothing here.</h1>
        <p className="t-base text-white/65 mt-3 max-w-[280px]">
          That page doesn&apos;t exist or the link expired.
        </p>
      </div>
      <div className="px-5 pb-7">
        <Link href="/home">
          <Button>Back to home</Button>
        </Link>
      </div>
    </Screen>
  );
}
