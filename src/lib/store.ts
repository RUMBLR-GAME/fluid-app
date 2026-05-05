"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  MOCK_USER,
  MOCK_TRANSACTIONS,
  MOCK_CONTACTS,
  type Transaction,
  type Contact,
} from "./mock/data";

interface SendFlowState {
  recipient: Contact | null;
  amount: number;
  note: string;
}

interface AppState {
  // User
  user: typeof MOCK_USER;
  balance: number;
  yieldRate: number;
  yieldEarned: number;

  // Onboarding (persisted)
  isOnboarded: boolean;
  setOnboarded: (val: boolean) => void;

  // Demo banner (persisted)
  demoBannerDismissed: boolean;
  dismissDemoBanner: () => void;

  // Transactions
  transactions: Transaction[];
  contacts: Contact[];

  // Send flow (transient)
  sendFlow: SendFlowState;
  setSendRecipient: (contact: Contact | null) => void;
  setSendAmount: (amount: number) => void;
  setSendNote: (note: string) => void;
  resetSendFlow: () => void;

  // Mock send action
  executeSend: () => Promise<{ success: true; tx: Transaction }>;

  // Card state (persisted)
  cardFrozen: boolean;
  setCardFrozen: (val: boolean) => void;
}

const emptySendFlow: SendFlowState = {
  recipient: null,
  amount: 0,
  note: "",
};

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      user: MOCK_USER,
      balance: MOCK_USER.balance,
      yieldRate: MOCK_USER.yieldRate,
      yieldEarned: MOCK_USER.yieldEarned,

      isOnboarded: true, // demo default — user hits /home directly
      setOnboarded: (val) => set({ isOnboarded: val }),

      demoBannerDismissed: false,
      dismissDemoBanner: () => set({ demoBannerDismissed: true }),

      transactions: MOCK_TRANSACTIONS,
      contacts: MOCK_CONTACTS,

      sendFlow: emptySendFlow,
      setSendRecipient: (recipient) =>
        set((s) => ({ sendFlow: { ...s.sendFlow, recipient } })),
      setSendAmount: (amount) =>
        set((s) => ({ sendFlow: { ...s.sendFlow, amount } })),
      setSendNote: (note) => set((s) => ({ sendFlow: { ...s.sendFlow, note } })),
      resetSendFlow: () => set({ sendFlow: emptySendFlow }),

      executeSend: async () => {
        const { sendFlow, balance } = get();
        if (!sendFlow.recipient || sendFlow.amount <= 0) {
          throw new Error("Invalid send");
        }
        // Simulate Solana confirmation latency (~400ms)
        await new Promise((r) => setTimeout(r, 400));

        const tx: Transaction = {
          id: `tx_${Date.now()}`,
          type: "send",
          counterparty: {
            name: sendFlow.recipient.name,
            handle: sendFlow.recipient.handle,
          },
          amount: sendFlow.amount,
          note: sendFlow.note || undefined,
          timestamp: new Date(),
          signature: Array.from({ length: 32 }, () =>
            "abcdefghjklmnpqrstuvwxyz123456789ABCDEFGHJKLMNPQRSTUVWXYZ"[
              Math.floor(Math.random() * 56)
            ]
          ).join(""),
          status: "confirmed",
        };

        set((s) => ({
          balance: balance - sendFlow.amount,
          transactions: [tx, ...s.transactions],
        }));

        return { success: true, tx };
      },

      cardFrozen: false,
      setCardFrozen: (val) => set({ cardFrozen: val }),
    }),
    {
      name: "fluid-app",
      storage: createJSONStorage(() => localStorage),
      // Only persist these — not transient send flow / mock data
      partialize: (state) => ({
        isOnboarded: state.isOnboarded,
        cardFrozen: state.cardFrozen,
        balance: state.balance,
        demoBannerDismissed: state.demoBannerDismissed,
        // We persist transactions too so the demo "remembers" sends across refresh
        transactions: state.transactions,
      }),
      // Convert serialised dates back to Date objects on rehydrate
      onRehydrateStorage: () => (state) => {
        if (state?.transactions) {
          state.transactions = state.transactions.map((tx) => ({
            ...tx,
            timestamp: new Date(tx.timestamp),
          }));
        }
      },
    }
  )
);
