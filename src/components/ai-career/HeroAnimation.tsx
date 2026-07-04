"use client";

import { motion } from "framer-motion";

export default function HeroAnimation() {
  return (
    <div className="relative w-full max-w-lg mx-auto" style={{ aspectRatio: "4/3" }}>
      <svg
        viewBox="0 0 500 375"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="docGrad" x1="100" y1="60" x2="400" y2="315">
            <stop offset="0%" stopColor="rgba(14,165,233,0.15)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0.05)" />
          </linearGradient>
          <linearGradient id="scanGrad" x1="100" y1="0" x2="100" y2="375">
            <stop offset="0%" stopColor="rgba(6,182,212,0)" />
            <stop offset="40%" stopColor="rgba(6,182,212,0.9)" />
            <stop offset="50%" stopColor="rgba(14,165,233,1)" />
            <stop offset="60%" stopColor="rgba(6,182,212,0.9)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0)" />
          </linearGradient>
          <linearGradient id="pdfGrad" x1="350" y1="100" x2="450" y2="280">
            <stop offset="0%" stopColor="rgba(14,165,233,0.2)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0.08)" />
          </linearGradient>
          <filter id="heroGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Resume Document (left side) */}
        <rect x="100" y="60" width="200" height="255" rx="8" stroke="rgba(14,165,233,0.4)" strokeWidth="1.5" fill="url(#docGrad)" filter="url(#heroGlow)" />
        {/* Document lines */}
        {[110, 140, 170, 200, 230, 260].map((y, i) => (
          <rect key={`line-${i}`} x="130" y={y} width={140 - (i === 0 ? 40 : i === 5 ? 80 : 0)} height="6" rx="3" fill={`rgba(14,165,233,${0.15 + i * 0.03})`} />
        ))}
        {/* Small header area */}
        <rect x="130" y="80" width="60" height="10" rx="3" fill="rgba(14,165,233,0.3)" />

        {/* Scanning laser beam */}
        <motion.rect
          x="100"
          y="60"
          width="200"
          height="60"
          fill="url(#scanGrad)"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: [40, 275, 40], opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />

        {/* Data particles flowing from doc to PDF */}
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.circle
            key={`particle-${i}`}
            cx="300"
            cy={160 + i * 30}
            r="3"
            fill="#06b6d4"
            filter="url(#softGlow)"
            initial={{ cx: 300, cy: 160 + i * 30, opacity: 0 }}
            animate={{
              cx: [300, 370],
              cy: [160 + i * 30, 170 + i * 20],
              opacity: [0, 1, 1, 0],
              r: [2, 4, 3],
            }}
            transition={{
              duration: 2,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* PDF Document (right side) */}
        <motion.rect
          x="350"
          y="100"
          width="110"
          height="155"
          rx="8"
          stroke="rgba(14,165,233,0.5)"
          strokeWidth="1.5"
          fill="url(#pdfGrad)"
          filter="url(#heroGlow)"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        />
        {/* PDF label */}
        <motion.text
          x="405"
          y="190"
          textAnchor="middle"
          fontFamily="var(--font-orbitron), Orbitron, sans-serif"
          fontWeight="700"
          fontSize="18"
          fill="#0ea5e9"
          filter="url(#softGlow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        >
          PDF
        </motion.text>
        {/* PDF content lines */}
        {[135, 150, 210, 225, 240].map((y, i) => (
          <motion.rect
            key={`pdf-line-${i}`}
            x="370"
            y={y}
            width={70 - (i === 2 ? 20 : 0)}
            height="4"
            rx="2"
            fill={`rgba(14,165,233,${0.12 + i * 0.04})`}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: [0, 1, 1, 0], scaleX: [0, 1, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 2 + i * 0.15, ease: "easeInOut" }}
            style={{ transformOrigin: "left center" }}
          />
        ))}

        {/* Decorative outer ring */}
        <motion.circle
          cx="250"
          cy="187"
          r="160"
          stroke="rgba(14,165,233,0.08)"
          strokeWidth="1"
          fill="none"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          cx="250"
          cy="187"
          r="175"
          stroke="rgba(6,182,212,0.05)"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="8 12"
          initial={{ rotate: 0 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </div>
  );
}