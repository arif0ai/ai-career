"use client";

import { motion } from "framer-motion";

interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <motion.div
      className={`flex items-center gap-2.5 ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hexGrad" x1="0" y1="0" x2="60" y2="60">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Hexagon */}
        <polygon
          points="30,2 54,16 54,44 30,58 6,44 6,16"
          stroke="url(#hexGrad)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />
        <polygon
          points="30,6 50,18 50,42 30,54 10,42 10,18"
          stroke="rgba(14,165,233,0.25)"
          strokeWidth="0.5"
          fill="rgba(14,165,233,0.05)"
        />
        {/* Stylized C */}
        <text
          x="30"
          y="38"
          textAnchor="middle"
          fontFamily="var(--font-orbitron), Orbitron, sans-serif"
          fontWeight="800"
          fontSize="28"
          fill="url(#hexGrad)"
          filter="url(#glow)"
        >
          C
        </text>
      </svg>
      <span
        className="font-bold tracking-wider neon-text"
        style={{
          fontFamily: "var(--font-orbitron), Orbitron, sans-serif",
          fontSize: size * 0.48,
          color: "#e2e8f0",
        }}
      >
        AI CAREER
      </span>
    </motion.div>
  );
}