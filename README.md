# Fluid · App

Production-ready PWA for Fluid — free, instant Australian dollar payments on Solana.

Built in Next.js 14 + React 18 + TypeScript + Tailwind + Framer Motion + Zustand.
Mobile-first. Phone-frame contained on desktop. Installs to home screen as a PWA.

---

## Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The app loads the splash, then routes to either `/welcome` (first time) or `/home` (returning).

## Build

```bash
npm run build
npm start
```

## Architecture

### Routes

```
/                       Splash → routes to /welcome or /home
/welcome                Hero "Send AUD. Anywhere." + CTAs
/onboarding/phone       Phone signup
/onboarding/verify      OTP code
/onboarding/details     Name + handle
/onboarding/bank        Link bank (Open Banking)
/onboarding/all-set     Success with particles → /home

/(tabs)/home            Balance, AUDD card, action row, recent
/(tabs)/activity        Search, filter pills, day groups
/(tabs)/card            Card surface, freeze, manage rows
/(tabs)/profile         Sections, settings rows, Solana footer

/send                   Pick recipient
/send/amount            Amount keypad
/send/confirm           Confirm with Solana fee + slide-to-send
/sent                   Success particles + Done

/tx/[id]                Transaction detail with Solscan link
/request                Receive QR (Solana network indicator)
/scan                   QR scanner placeholder
/topup                  Pick amount, mock bank flow

/earn                   Yield rate detail with hero glow
/split                  Split bill
/scheduled              Recurring payments
/tax                    Tax & statements (on-chain proof)
/refer                  Refer & earn ($10 bonus)

/settings/account       Personal details
/settings/security      PIN, biometric, recovery
/settings/notifications Notification preferences
/settings/help          Help & contact

/notifications/received Money received celebration screen
/declined               Send failed error state
```

### State

`/lib/store.ts` — Zustand store. Single source of truth. Wallet, balance, transactions, send flow, card frozen state. The mock `executeSend` simulates 400ms Solana confirmation and adds the tx to state.

`/lib/mock/data.ts` — realistic mock data (transactions, contacts, user). Replace with Solana fetches when backend lands.

`/lib/solana.ts` — Solana integration STUB. Currently throws. When we wire the backend, fill these in and the app picks it up automatically.

### Brand atoms

`/components/brand/Logos.tsx` — Fluid wordmark (standard + on-mint), Solana mark (official SVG verbatim), Powered by Solana lockup.

`/components/brand/Particle.tsx` — Capsule particle motif. Halo + trail + body + hot core. Used on confirmation moments only — never as ambient decoration.

`/components/ui/AUDDCard.tsx` — Mint card surface with Fluid On-mint logo + Solana mark. Supports `frozen` variant.

`/components/ui/atoms.tsx` — Eyebrow, Counter (with optional glow), ScreenHeader, ActionButton (mint affordance), PrimaryCTA, SecondaryCTA.

`/components/ui/TabBar.tsx` — Bottom tab bar.

### Brand tokens

All v17 tokens locked in `tailwind.config.ts`:
- `mint` `#66CD83` (primary)
- `mint-glow` `#9CE0AE` (eyebrows, icons)
- `mint-ink` `#0F2E1A` (text on mint)
- `solana-purple` `#9945FF`
- `solana-glow` `#9C70FF`

Letter-spacing utilities: `tracking-hero` (-3%), `tracking-head` (-2%), `tracking-eyebrow` (+18%).

## Design rules (locked from v17)

- **Counters are calm by default**. Glow only on hero/celebration: Confirm amount, Earn rate, Money Received, Refer & Earn $10. Never on Home balance, Activity amounts, list values.
- **Particles are confirmation-only**. Sent, Welcome, Splash, All Set, Top Up success, Money Received. Never as ambient decoration.
- **Solana attribution is restrained**. Confirm fee line, Tx Detail Solscan link, Profile footer, Card page footer, Receive QR network indicator, Tax & Statements footer. Never on Home, Activity, Send.
- **AUDD card surface** uses the real Fluid On-mint logo + Solana mark. Same lockup wherever the mint card appears.

## Backend integration (TODO)

When we wire real Solana:

1. Set `NEXT_PUBLIC_SOLANA_RPC` env var (Helius mainnet endpoint)
2. Implement `/lib/solana.ts` — `sendAUDD`, `fetchTransactions`, `fetchBalance`
3. Update store actions to call these instead of mock simulations
4. Add wallet creation/import flow (replace hard-coded "Hannah" user)

Everything else — every screen, every interaction, every animation — already works.
