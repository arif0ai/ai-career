"use client";

import { motion } from "framer-motion";
import Logo from "./Logo";
import HeroAnimation from "./HeroAnimation";
import type { View } from "./LandingPage";

interface HeroSectionProps {
  onGetStarted: (view: View) => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-6 text-center lg:text-left"
        >
          <div className="flex items-center justify-center lg:justify-start gap-2">
            <Logo size={28} className="!gap-2" />
          </div>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
          >
            <span className="gradient-text">Advance</span>
            <br />
            <span className="shimmer-text">your Career</span>
          </h1>
          <p className="text-base sm:text-lg text-[#7da0c4] leading-relaxed max-w-xl mx-auto lg:mx-0">
            Upload your resume, paste any job description, and let AI forge a
            professional, tailored PDF — cover letter and resume — in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onGetStarted("signup")}
              className="btn-neon text-base !py-3.5 !px-8"
            >
              Get Started Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onGetStarted("login")}
              className="btn-outline-neon text-base !py-3.5 !px-8"
            >
              Login
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Hero Animation */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <HeroAnimation />
        </motion.div>
      </div>
    </section>
  );
}