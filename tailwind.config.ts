import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // v17 brand tokens — locked
        mint: {
          DEFAULT: "#66CD83", // primary
          glow: "#9CE0AE",    // mint-glow (eyebrows, icons, accents)
          ink: "#0F2E1A",     // text on mint surfaces
          deep: "#3DAF5C",
        },
        solana: {
          purple: "#9945FF",
          glow: "#9C70FF",
          mint: "#19FB9B",
          teal: "#28E0B9",
          blue: "#5497D5",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        // v17 typography ladder
        hero: "-0.03em",   // -3%
        head: "-0.02em",   // -2%
        body: "-0.01em",   // -1%
        eyebrow: "0.18em", // +18%
        card: "0.04em",    // +4% for card numbers
      },
      animation: {
        "particle-float": "particleFloat 8s ease-in-out infinite",
        "ring-success": "ringSuccess 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "balance-fade-in": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        particleFloat: {
          "0%, 100%": { transform: "translate(0, 0)", opacity: "0.6" },
          "50%": { transform: "translate(8px, -12px)", opacity: "1" },
        },
        ringSuccess: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "60%": { transform: "scale(1.05)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      borderRadius: {
        phone: "54px",
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};
export default config;
