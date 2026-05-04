/**
 * Mock data layer — used by the entire app while we build screens.
 * Backend integration will replace these reads with real Solana/AUDD calls.
 */

export interface Transaction {
  id: string;
  type: "send" | "receive" | "request" | "topup" | "earn";
  counterparty: {
    name: string;
    handle: string;
    avatar?: string; // initials fallback if absent
  };
  amount: number; // AUD
  note?: string;
  timestamp: Date;
  signature?: string; // Solana tx signature
  status: "pending" | "confirmed" | "failed";
}

export interface Contact {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  recent?: boolean;
}

const now = Date.now();
const minutes = (n: number) => n * 60_000;
const hours = (n: number) => n * 3_600_000;
const days = (n: number) => n * 86_400_000;

export const MOCK_USER = {
  id: "u_hannah",
  name: "Hannah Wright",
  firstName: "Hannah",
  handle: "hannah",
  initials: "HW",
  balance: 1247.5,
  yieldRate: 4.2,
  yieldEarned: 87.42,
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "tx1",
    type: "receive",
    counterparty: { name: "Jess Kim", handle: "jess" },
    amount: 18.5,
    note: "Brunch ☕ split with 3",
    timestamp: new Date(now - minutes(12)),
    signature: "KFW3a29Q4A28E9b7c2x1ZpQrVnT8s4Mh",
    status: "confirmed",
  },
  {
    id: "tx2",
    type: "send",
    counterparty: { name: "Marcus Lee", handle: "marcus" },
    amount: 5.5,
    note: "Coffee",
    timestamp: new Date(now - hours(2)),
    signature: "2sJk9WnP4xVqF8aYR3mTcNbE5gH7uLz1",
    status: "confirmed",
  },
  {
    id: "tx3",
    type: "topup",
    counterparty: { name: "Top up from CBA", handle: "topup" },
    amount: 200,
    timestamp: new Date(now - hours(6)),
    signature: "9PuwYvmCWCceEh1m8w1FzXax5UaJBM1u",
    status: "confirmed",
  },
  {
    id: "tx4",
    type: "send",
    counterparty: { name: "Liam O'Connor", handle: "liam" },
    amount: 48,
    note: "Dinner Friday",
    timestamp: new Date(now - days(1)),
    signature: "Bk7QnRsF2vYhTjWcLgP5mVdX9eA3yU8z",
    status: "confirmed",
  },
  {
    id: "tx5",
    type: "receive",
    counterparty: { name: "Aaliyah Nguyen", handle: "aaliyah" },
    amount: 100,
    note: "Concert tickets",
    timestamp: new Date(now - days(2)),
    signature: "Hg5VxNmKpLwT8aRsE4qZyJ2bC7dF9uB3",
    status: "confirmed",
  },
  {
    id: "tx6",
    type: "send",
    counterparty: { name: "Jess Kim", handle: "jess" },
    amount: 12,
    note: "Lunch",
    timestamp: new Date(now - days(3)),
    signature: "Tw9QvJcXmL4nRpKsB7yE2hF8aZ5dG3uV",
    status: "confirmed",
  },
  {
    id: "tx7",
    type: "earn",
    counterparty: { name: "Earn interest", handle: "earn" },
    amount: 4.32,
    timestamp: new Date(now - days(7)),
    status: "confirmed",
  },
];

export const MOCK_CONTACTS: Contact[] = [
  { id: "c1", name: "Jess Kim", handle: "jess", recent: true },
  { id: "c2", name: "Marcus Lee", handle: "marcus", recent: true },
  { id: "c3", name: "Liam O'Connor", handle: "liam", recent: true },
  { id: "c4", name: "Aaliyah Nguyen", handle: "aaliyah", recent: true },
  { id: "c5", name: "Sam Patel", handle: "sam" },
  { id: "c6", name: "Olivia Tran", handle: "olivia" },
  { id: "c7", name: "Daniel Harris", handle: "daniel" },
  { id: "c8", name: "Sophie Chen", handle: "sophie" },
  { id: "c9", name: "Noah Williams", handle: "noah" },
];

/** Get initials from a name */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
