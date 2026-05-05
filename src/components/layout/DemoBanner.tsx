"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/lib/store";
import { X } from "@/components/icons";
import { track } from "@/lib/analytics";

const FEEDBACK_URL = "mailto:gray@block9.co?subject=Fluid%20feedback";

/**
 * Demo mode banner — sits above Home content.
 * Tells testers they're seeing mock data, links to feedback.
 * Dismissible, persists dismissal across sessions.
 */
export function DemoBanner() {
  const { demoBannerDismissed, dismissDemoBanner } = useApp();

  return (
    <AnimatePresence>
      {!demoBannerDismissed && (
        <motion.div
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="px-5 mt-3 overflow-hidden"
        >
          <div
            className="rounded-md flex items-start gap-3 p-3"
            style={{
              background: "rgba(102,205,131,0.06)",
              border: "1px solid rgba(102,205,131,0.18)",
            }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint shrink-0 mt-0.5">
              <span className="t-eyebrow text-mint-ink text-[9px] tracking-[0.04em]">β</span>
            </span>
            <div className="flex-1 min-w-0">
              <p className="t-sm text-white">
                <span className="font-semibold">Preview mode.</span>{" "}
                <span className="text-white/65">
                  Mock data — no real money moves yet.{" "}
                </span>
                <a
                  href={FEEDBACK_URL}
                  onClick={() => track("feedback_link_tapped")}
                  className="text-mint-glow font-semibold underline-offset-2 hover:underline"
                >
                  Send feedback
                </a>
              </p>
            </div>
            <button
              onClick={() => {
                track("demo_banner_dismissed");
                dismissDemoBanner();
              }}
              aria-label="Dismiss"
              className="flex h-6 w-6 items-center justify-center rounded-full text-white/55 active:text-white shrink-0"
            >
              <X size="xs" strokeWidth={2} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
