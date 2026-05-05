import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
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
        danger: "#FF5A5A",
        warning: "#FFB23F",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.16em",
        caption: "-0.005em",
        body: "-0.01em",
        lg: "-0.015em",
        h3: "-0.02em",
        h2: "-0.025em",
        h1: "-0.03em",
        hero: "-0.035em",
        display: "-0.04em",
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "28px",
        card: "20px",
        sheet: "28px",
        surface: "16px",
      },
      animation: {
        "fade-in": "fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up": "fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in": "scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};
export default config;
