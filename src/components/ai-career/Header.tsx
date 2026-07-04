"use client";

import { useState, type MouseEvent, type ReactNode, type ButtonHTMLAttributes } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { useAuth } from "@/contexts/AuthContext";

type View = "landing" | "login" | "signup" | "dashboard";

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

/* ─── Ripple Button wrapper ─── */
function RippleButton({
  children,
  className = "",
  onClick,
  ...rest
}: {
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
    onClick?.(e);
  };

  return (
    <button className={`relative overflow-hidden ${className}`} onClick={handleClick} {...rest}>
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full pointer-events-none animate-[ripple-expand_0.6s_ease-out_forwards]"
          style={{
            left: `${r.x}%`,
            top: `${r.y}%`,
            width: "20px",
            height: "20px",
            marginLeft: "-10px",
            marginTop: "-10px",
            background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)",
          }}
        />
      ))}
    </button>
  );
}

export default function Header({ currentView, setCurrentView }: HeaderProps) {
  const { isAuthenticated, userEmail, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mt-4 glass-panel-strong px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => setCurrentView(isAuthenticated ? "dashboard" : "landing")}
            className="focus:outline-none"
          >
            <Logo size={36} />
          </button>

          {/* Dashboard Label (when authenticated) */}
          {isAuthenticated && currentView === "dashboard" && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden sm:block text-sm font-medium text-[#7da0c4] mr-auto ml-4"
              style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
            >
              Dashboard
            </motion.span>
          )}

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-[#7da0c4] hidden md:inline">
                  {userEmail}
                </span>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#06b6d4] flex items-center justify-center text-[#020617] font-bold text-sm">
                  {userEmail?.[0]?.toUpperCase() || "U"}
                </div>
                <RippleButton
                  onClick={logout}
                  className="btn-outline-neon text-sm !py-2 !px-4"
                >
                  Logout
                </RippleButton>
              </>
            ) : (
              <>
                {currentView === "landing" && (
                  <RippleButton
                    onClick={() => setCurrentView("login")}
                    className="btn-outline-neon text-sm !py-2 !px-4"
                  >
                    Login
                  </RippleButton>
                )}
                <RippleButton
                  onClick={() =>
                    setCurrentView(
                      currentView === "login" ? "signup"
                      : currentView === "signup" ? "login"
                      : "signup"
                    )
                  }
                  className="btn-neon text-sm !py-2 !px-4"
                >
                  {currentView === "signup" ? "Login" : "Sign Up"}
                </RippleButton>
              </>
            )}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              className="block w-5 h-0.5 bg-[#0ea5e9] rounded-full"
              animate={mobileMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            />
            <motion.span
              className="block w-5 h-0.5 bg-[#0ea5e9] rounded-full"
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            />
            <motion.span
              className="block w-5 h-0.5 bg-[#0ea5e9] rounded-full"
              animate={mobileMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-panel-strong mt-2 px-4 py-3 flex flex-col gap-3 sm:hidden overflow-hidden"
            >
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#06b6d4] flex items-center justify-center text-[#020617] font-bold text-sm">
                      {userEmail?.[0]?.toUpperCase() || "U"}
                    </div>
                    <span className="text-sm text-[#7da0c4]">{userEmail}</span>
                  </div>
                  <RippleButton
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="btn-outline-neon text-sm !py-2 !px-4 text-center"
                  >
                    Logout
                  </RippleButton>
                </>
              ) : (
                <>
                  <RippleButton
                    onClick={() => {
                      setCurrentView("login");
                      setMobileMenuOpen(false);
                    }}
                    className="btn-outline-neon text-sm !py-2 !px-4 text-center"
                  >
                    Login
                  </RippleButton>
                  <RippleButton
                    onClick={() => {
                      setCurrentView("signup");
                      setMobileMenuOpen(false);
                    }}
                    className="btn-neon text-sm !py-2 !px-4 text-center"
                  >
                    Sign Up
                  </RippleButton>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}