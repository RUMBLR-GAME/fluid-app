"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Capsule particle motif — refined.
 *
 * Used ONLY on:
 *  - Sent screen (the moment that earns it)
 *  - All Set screen (onboarding completion)
 *
 * Refinements vs old version:
 *  - Lower opacity (0.5 max instead of 1.0)
 *  - Smaller capsules
 *  - Less halo blur
 *  - Slower, gentler drift
 */

interface ParticleProps {
  color?: "mint" | "purple";
  size?: "sm" | "md";
  delay?: number;
  left: string;
  top: string;
}

const SIZE = {
  sm: { capW: 24, capH: 6, haloW: 70, haloH: 22 },
  md: { capW: 36, capH: 9, haloW: 100, haloH: 32 },
};

const COLORS = {
  mint: { core: "#9CE0AE", halo: "#66CD83" },
  purple: { core: "#9C70FF", halo: "#9945FF" },
};

function Particle({
  color = "mint",
  size = "md",
  delay = 0,
  left,
  top,
}: ParticleProps) {
  const s = SIZE[size];
  const c = COLORS[color];

  return (
    <motion.div
      className="pointer-events-none absolute"
      style={{ width: s.haloW, height: s.haloH, left, top }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 0.5, scale: 1 }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, 3, -2, 0],
          y: [0, -2, 1, 0],
        }}
        transition={{
          duration: 8 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        <div
          className="absolute inset-0 rounded-full opacity-50 blur-sm"
          style={{
            background: `radial-gradient(ellipse at center, ${c.halo}55 0%, ${c.halo}00 70%)`,
          }}
        />
        <div
          className="absolute"
          style={{
            width: s.capW,
            height: s.capH,
            left: (s.haloW - s.capW) / 2,
            top: (s.haloH - s.capH) / 2,
            borderRadius: s.capH,
            background: c.core,
            opacity: 0.85,
          }}
        />
        <div
          className="absolute"
          style={{
            width: s.capW * 0.4,
            height: s.capH * 0.5,
            left: (s.haloW - s.capW) / 2 + s.capW * 0.4,
            top: (s.haloH - s.capH * 0.5) / 2,
            borderRadius: s.capH * 0.25,
            background: "rgba(255,255,255,0.7)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export function ParticleField({ className }: { className?: string }) {
  const specs: Array<{ color: "mint" | "purple"; size: "sm" | "md"; left: string; top: string; delay: number }> = [
    { color: "mint", size: "sm", left: "12%", top: "18%", delay: 0 },
    { color: "purple", size: "sm", left: "70%", top: "15%", delay: 0.18 },
    { color: "mint", size: "md", left: "82%", top: "55%", delay: 0.32 },
    { color: "purple", size: "sm", left: "8%", top: "62%", delay: 0.22 },
    { color: "mint", size: "sm", left: "55%", top: "78%", delay: 0.4 },
  ];

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {specs.map((spec, i) => (
        <Particle key={i} {...spec} />
      ))}
    </div>
  );
}
