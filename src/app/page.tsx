"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import ParticleBackground from "@/components/ai-career/ParticleBackground";
import Header from "@/components/ai-career/Header";
import LandingPage, { type View } from "@/components/ai-career/LandingPage";
import AuthCard from "@/components/ai-career/AuthCard";
import Dashboard from "@/components/ai-career/Dashboard";

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [view, setView] = useState<View>("landing");

  const effectiveView = useMemo<View>(() => {
    if (isAuthenticated && (view === "landing" || view === "login" || view === "signup")) {
      return "dashboard";
    }
    if (!isAuthenticated && view === "dashboard") {
      return "landing";
    }
    return view;
  }, [isAuthenticated, view]);

  const handleSetView = (v: View) => {
    setView(v);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <ParticleBackground />
      <Header currentView={effectiveView} setCurrentView={handleSetView} />

      <main className="relative z-10 flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {effectiveView === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <LandingPage setCurrentView={handleSetView} />
            </motion.div>
          )}

          {effectiveView === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AuthCard mode="login" setCurrentView={handleSetView} />
            </motion.div>
          )}

          {effectiveView === "signup" && (
            <motion.div
              key="signup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AuthCard mode="signup" setCurrentView={handleSetView} />
            </motion.div>
          )}

          {effectiveView === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}