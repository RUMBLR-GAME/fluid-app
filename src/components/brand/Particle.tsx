"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ParticleColor = "mint" | "purple";
type ParticleSize = "sm" | "md" | "lg";

interface ParticleProps {
  color?: ParticleColor;
  size?: ParticleSize;
  className?: string;
  delay?: number;
  left?: string;
  top?: string;
}

const SIZE_MAP = {
  sm: { capW: 32, capH: 9, haloW: 96, haloH: 30 },
  md: { capW: 48, capH: 12, haloW: 130, haloH: 40 },
  lg: { capW: 64, capH: 16, haloW: 170, haloH: 56 },
};

const COLORS = {
  mint: { core: "#9CE0AE", halo: "#66CD83" },
  purple: { core: "#9C70FF", halo: "#9945FF" },
};

/**
 * A single capsule particle — halo + trail + body + hot core.
 * Use sparingly. Only on confirmation moments. Never as ambient decoration.
 */
export function Particle({
  color = "mint",
  size = "md",
  className,
  delay = 0,
  left,
  top,
}: ParticleProps) {
  const s = SIZE_MAP[size];
  const c = COLORS[color];

  return (
    <motion.div
      className={cn("pointer-events-none absolute", className)}
      style={{ width: s.haloW, height: s.haloH, left, top }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, 4, -2, 0],
          y: [0, -3, 2, 0],
        }}
        transition={{
          duration: 6 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        {/* Halo — radial blurred glow */}
        <div
          className="absolute inset-0 rounded-full opacity-70 blur-md"
          style={{
            background: `radial-gradient(ellipse at center, ${c.halo}55 0%, ${c.halo}00 70%)`,
          }}
        />
        {/* Trail — fading streak behind body */}
        <div
          className="absolute"
          style={{
            width: s.capW * 1.4,
            height: s.capH * 0.5,
            left: (s.haloW - s.capW * 2.2) / 2,
            top: (s.haloH - s.capH * 0.5) / 2,
            borderRadius: 9999,
            background: `linear-gradient(to right, ${c.core}00, ${c.core}66)`,
          }}
        />
        {/* Body capsule */}
        <div
          className="absolute"
          style={{
            width: s.capW,
            height: s.capH,
            left: (s.haloW - s.capW) / 2 + s.capW * 0.15,
            top: (s.haloH - s.capH) / 2,
            borderRadius: s.capH / 2,
            background: c.core,
          }}
        />
        {/* Hot core — bright centre */}
        <div
          className="absolute"
          style={{
            width: s.capW * 0.5,
            height: s.capH * 0.5,
            left: (s.haloW - s.capW) / 2 + s.capW * 0.4,
            top: (s.haloH - s.capH * 0.5) / 2,
            borderRadius: s.capH * 0.25,
            background: "rgba(255,255,255,0.85)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Standard 5-particle field. Use on Sent, Welcome, Splash, All Set, success states.
 * Distribution avoids dead-centre so they sit behind content rather than competing with it.
 */
export function ParticleField({ className }: { className?: string }) {
  const specs: Array<{ color: ParticleColor; size: ParticleSize; left: string; top: string; delay: number }> = [
    { color: "mint", size: "md", left: "8%", top: "16%", delay: 0 },
    { color: "purple", size: "sm", left: "62%", top: "13%", delay: 0.15 },
    { color: "mint", size: "sm", left: "70%", top: "44%", delay: 0.3 },
    { color: "purple", size: "md", left: "5%", top: "48%", delay: 0.2 },
    { color: "mint", size: "lg", left: "50%", top: "22%", delay: 0.4 },
  ];

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {specs.map((spec, i) => (
        <Particle
          key={i}
          color={spec.color}
          size={spec.size}
          delay={spec.delay}
          left={spec.left}
          top={spec.top}
        />
      ))}
    </div>
  );
}
