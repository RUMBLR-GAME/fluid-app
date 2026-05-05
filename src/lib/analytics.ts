"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Type-safe analytics events for Fluid.
 * Add new events here as needed — keeps event taxonomy clean.
 *
 * Usage:
 *   import { track } from "@/lib/analytics";
 *   track("send_started", { recipient_type: "contact" });
 */

type EventMap = {
  // Send flow
  send_started: { recipient_type: "contact" | "new_handle" };
  send_amount_entered: { amount_band: "under_50" | "50_500" | "over_500" };
  send_confirmed: { amount_band: "under_50" | "50_500" | "over_500" };
  send_completed: { amount_band: "under_50" | "50_500" | "over_500" };

  // Card actions
  card_freeze_toggled: { now_frozen: boolean };
  card_apple_pay_tapped: Record<string, never>;
  card_google_pay_tapped: Record<string, never>;

  // Discovery
  earn_viewed: Record<string, never>;
  refer_link_copied: Record<string, never>;
  receive_qr_viewed: Record<string, never>;
  topup_started: Record<string, never>;

  // Engagement
  feedback_link_tapped: Record<string, never>;
  demo_banner_dismissed: Record<string, never>;
  handle_copied: Record<string, never>;
};

export function track<K extends keyof EventMap>(
  event: K,
  ...args: EventMap[K] extends Record<string, never> ? [] : [EventMap[K]]
): void {
  try {
    vercelTrack(event, args[0] as Record<string, string | number | boolean | null>);
  } catch {
    // Silently swallow — analytics should never break the UX
  }
}

/** Helper to band an amount for analytics privacy */
export function amountBand(amount: number): "under_50" | "50_500" | "over_500" {
  if (amount < 50) return "under_50";
  if (amount <= 500) return "50_500";
  return "over_500";
}
