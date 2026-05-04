/**
 * Solana integration layer — STUB.
 *
 * Currently returns mock data so the UI works end-to-end. When we wire
 * the backend, replace these implementations with real @solana/web3.js
 * calls using the shared Helius RPC (already configured via env).
 *
 * Don't call these from components directly — go through the Zustand
 * store. That way swapping mock → real is one file, not 50.
 */

import type { Transaction } from "./mock/data";

export interface SolanaConfig {
  rpcUrl: string;
  audMint: string; // AUDD mint address on mainnet
}

export const config: SolanaConfig = {
  rpcUrl:
    process.env.NEXT_PUBLIC_SOLANA_RPC ||
    "https://mainnet.helius-rpc.com/?api-key=YOUR_KEY",
  audMint: "AUDDp7yJ4eVZv5cF1k5Yt6TQz2gMsvEX2Z7mKhCq3J9d", // placeholder — real mint TBD
};

/**
 * Send AUDD from wallet A to wallet B. Returns the signature on confirmation.
 * Currently stubbed — see @/lib/store.ts:executeSend for the mock simulation.
 */
export async function sendAUDD(opts: {
  from: string;
  to: string;
  amount: number;
  memo?: string;
}): Promise<{ signature: string }> {
  // TODO: swap for @solana/web3.js Transaction with TOKEN_PROGRAM transfer
  // and Memo program instruction
  throw new Error("Not implemented — use mock executeSend in store.ts");
}

/**
 * Fetch all AUDD transactions for a wallet, parsed into our Transaction shape.
 * Will use Helius's enhanced API for transaction parsing.
 */
export async function fetchTransactions(walletAddress: string): Promise<Transaction[]> {
  // TODO: GET https://api.helius.xyz/v0/addresses/{addr}/transactions
  // filter to AUDD mint, parse senders/recipients/amounts/memos
  throw new Error("Not implemented");
}

/**
 * Get current AUDD balance for a wallet.
 */
export async function fetchBalance(walletAddress: string): Promise<number> {
  // TODO: getTokenAccountBalance for AUDD ATA
  throw new Error("Not implemented");
}
