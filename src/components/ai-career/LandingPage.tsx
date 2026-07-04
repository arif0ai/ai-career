"use client";

import { motion } from "framer-motion";
import HeroSection from "./HeroSection";
import HowItWorks from "./HowItWorks";
import WhyAiCareer from "./WhyAiCareer";
import Footer from "./Footer";

export type View = "landing" | "login" | "signup" | "dashboard";

interface LandingPageProps {
  setCurrentView: (view: View) => void;
}

export default function LandingPage({ setCurrentView }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <HeroSection onGetStarted={setCurrentView} />
      <HowItWorks />
      <WhyAiCareer />
      <Footer />
    </div>
  );
}