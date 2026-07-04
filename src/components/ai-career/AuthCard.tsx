"use client";

import { useState, useRef, type FormEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import type { View } from "./LandingPage";

interface AuthCardProps {
  mode: "login" | "signup";
  setCurrentView: (view: View) => void;
}

export default function AuthCard({ mode, setCurrentView }: AuthCardProps) {
  const { login, signup, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [authenticating, setAuthenticating] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const submitRef = useRef<HTMLButtonElement>(null);

  const isLogin = mode === "login";
  const title = isLogin ? "Welcome Back" : "Create Account";
  const subtitle = isLogin
    ? "Sign in to access your AI-powered career tools."
    : "Start forging your professional documents today.";

  const handleRipple = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setAuthenticating(true);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password, name);
      }
      setCurrentView("dashboard");
    } catch {
      setAuthenticating(false);
    }
  };

  const switchText = isLogin
    ? "Don't have an account?"
    : "Already have an account?";
  const switchAction = isLogin ? "Sign Up" : "Login";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.97 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="glass-panel-strong neon-border p-8 sm:p-10">
          {/* Title */}
          <div className="text-center mb-8">
            <h2
              className="text-2xl sm:text-3xl font-bold mb-2"
              style={{
                fontFamily: "var(--font-orbitron), Orbitron, sans-serif",
              }}
            >
              <span className="gradient-text">{title}</span>
            </h2>
            <p className="text-sm text-[#7da0c4]">{subtitle}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {!isLogin && (
              <div>
                <label className="block text-sm text-[#7da0c4] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-neon"
                  placeholder="John Doe"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-[#7da0c4] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-neon"
                placeholder="you@company.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-[#7da0c4] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-neon"
                placeholder="Enter your password"
                required
                minLength={1}
              />
            </div>

            {/* Submit */}
            <motion.button
              ref={submitRef}
              type="submit"
              disabled={authenticating || isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRipple}
              className="btn-neon w-full !py-3.5 text-base mt-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            >
              {authenticating ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Authenticating...
                </span>
              ) : isLogin ? (
                "Login"
              ) : (
                "Sign Up"
              )}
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
            </motion.button>
          </form>

          {/* Switch */}
          <div className="mt-6 text-center text-sm text-[#7da0c4]">
            {switchText}{" "}
            <button
              onClick={() => setCurrentView(isLogin ? "signup" : "login")}
              className="text-[#0ea5e9] hover:text-[#22d3ee] transition-colors font-semibold"
            >
              {switchAction}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}