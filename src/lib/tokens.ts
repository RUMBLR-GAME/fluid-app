/**
 * Fluid design tokens — locked.
 *
 * Every screen in the app uses these tokens and only these tokens.
 * If a screen needs a value that isn't here, the answer is to use the
 * nearest token, not invent a new one.
 *
 * Inspired by Revolut's spacing rigour and Cash App's typography brutality.
 */

// === Spacing (4-pt grid + iOS standards) ===
// Use these for ALL padding, margin, and gap values.
// 28 and 36 are standard iOS rhythms for between-section spacing.
export const space = {
  px: "1px",
  0.5: "2px",
  1: "4px",
  1.5: "6px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "32px",
  9: "36px",
  10: "40px",
  12: "48px",
  16: "64px",
  20: "80px",
} as const;

// === Type scale ===
// Inspired by Cash App's "go big or go small" approach.
// Body text is 15px (between iOS 17 and Revolut 16).
export const text = {
  xs: { size: "11px", weight: 700, tracking: "0.16em", lineHeight: "1.3" },   // eyebrow caps
  caption: { size: "12px", weight: 500, tracking: "-0.005em", lineHeight: "1.4" }, // micro
  sm: { size: "13px", weight: 500, tracking: "-0.005em", lineHeight: "1.4" }, // small body
  base: { size: "15px", weight: 500, tracking: "-0.01em", lineHeight: "1.5" },   // body
  lg: { size: "17px", weight: 600, tracking: "-0.015em", lineHeight: "1.4" },  // emphasised body
  h3: { size: "22px", weight: 700, tracking: "-0.02em", lineHeight: "1.2" },   // small heading
  h2: { size: "28px", weight: 700, tracking: "-0.025em", lineHeight: "1.15" }, // section heading
  h1: { size: "36px", weight: 700, tracking: "-0.03em", lineHeight: "1.05" },  // screen title
  hero: { size: "56px", weight: 600, tracking: "-0.035em", lineHeight: "0.95" }, // hero
  display: { size: "80px", weight: 600, tracking: "-0.04em", lineHeight: "0.92" }, // display
} as const;

// === Radius scale ===
export const radius = {
  none: "0",
  xs: "6px",
  sm: "10px",
  md: "14px",
  lg: "20px",
  xl: "28px",
  pill: "9999px",
  card: "20px",
  sheet: "28px",
  surface: "16px",
} as const;

// === Brand colour primitives ===
export const colors = {
  ink: "#000000",
  surface: {
    1: "rgba(255,255,255,0.04)",
    2: "rgba(255,255,255,0.06)",
    3: "rgba(255,255,255,0.08)",
  },
  border: {
    subtle: "rgba(255,255,255,0.06)",
    base: "rgba(255,255,255,0.08)",
    strong: "rgba(255,255,255,0.14)",
  },
  text: {
    primary: "rgba(255,255,255,1)",
    secondary: "rgba(255,255,255,0.65)",
    tertiary: "rgba(255,255,255,0.45)",
    quaternary: "rgba(255,255,255,0.30)",
  },
  mint: {
    DEFAULT: "#66CD83",
    glow: "#9CE0AE",
    deep: "#3DAF5C",
    ink: "#0F2E1A",
  },
  solana: {
    purple: "#9945FF",
    glow: "#9C70FF",
  },
  state: {
    danger: "#FF5A5A",
    warning: "#FFB23F",
    success: "#66CD83",
  },
} as const;

// === Icon sizes (only these) ===
export const iconSizes = {
  xs: 14,  // inside small chips
  sm: 18,  // list rows, secondary
  md: 20,  // primary list rows
  lg: 22,  // action buttons
  xl: 28,  // empty states
} as const;

// === Animation curves ===
export const easing = {
  out: [0.16, 1, 0.3, 1] as const, // standard exit
  inOut: [0.4, 0, 0.2, 1] as const, // page transitions
  spring: { type: "spring", stiffness: 380, damping: 32 } as const,
} as const;

// === Animation timings ===
export const duration = {
  fast: 0.18,
  base: 0.28,
  slow: 0.5,
  splash: 1.6,
} as const;
