"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, CheckCircle2, ArrowRight, Mail, Zap, Code2, Rocket } from "lucide-react";
import { PROFILE_IMAGE } from "@/constants";
import grainImage from "@/assets/images/grain.jpg";
import { useScrollLock } from "@/hooks/useScrollLock";

const WELCOME_SESSION_KEY = "welcome_modal_seen";

export const WelcomeToast = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const remainingRef = useRef(8000);
  const lastTickRef = useRef<number | null>(null);

  const markSeen = () => {
    try {
      sessionStorage.setItem(WELCOME_SESSION_KEY, "1");
    } catch {
      // sessionStorage unavailable (e.g., strict privacy mode)
    }
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem(WELCOME_SESSION_KEY) === "1") {
        setIsVisible(false);
      }
    } catch {
      // sessionStorage unavailable (e.g., strict privacy mode)
    }
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused) {
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = Date.now();
    const autoCloseTimer = setTimeout(() => {
      markSeen();
      setIsVisible(false);
    }, remainingRef.current);

    return () => {
      clearTimeout(autoCloseTimer);
      if (lastTickRef.current !== null) {
        remainingRef.current = Math.max(
          0,
          remainingRef.current - (Date.now() - lastTickRef.current)
        );
      }
    };
  }, [isVisible, isPaused]);

  const handleDismiss = () => {
    markSeen();
    setIsVisible(false);
  };

  const handleNavigate = (targetId: string) => {
    markSeen();
    setIsVisible(false);
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  useScrollLock(isVisible);

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        markSeen();
        setIsVisible(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Soft Translucent Backdrop — visible from first SSR frame to prevent content flash */}
          <motion.div
            data-scroll-lock="true"
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-md pointer-events-auto touch-none overscroll-none"
            onClick={handleDismiss}
          />

          {/* Centered Modal Wrapper */}
          <div className="fixed inset-0 pointer-events-none z-[9999] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="welcome-modal-title"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              initial={false}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="w-full max-w-[460px] relative overflow-hidden rounded-3xl bg-gray-950/90 border border-white/20 shadow-2xl shadow-black/90 text-white p-6 sm:p-8 backdrop-blur-2xl pointer-events-auto"
            >
              {/* Countdown Progress Bar — shrinks right→left over 8s and pauses on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 overflow-hidden">
                <div
                  style={{
                    transformOrigin: "left",
                    animation: "welcome-countdown 8s linear forwards",
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                  className="h-full w-full bg-gradient-to-r from-emerald-400 via-sky-400 to-purple-400"
                />
              </div>

              {/* Background grain texture */}
              <div
                className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  backgroundImage: `url(${grainImage.src})`,
                }}
              />

              {/* Top Header Row: Availability Badge & Close Button */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[10.5px] font-mono font-bold uppercase tracking-[0.12em]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                  <span>Available for Hire</span>
                </div>

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 text-white/60 hover:text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Close welcome modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Header */}
              <div className="relative z-10 mb-5">
                <div className="flex items-center gap-4">
                  {/* Avatar with subtle rotating gradient ring */}
                  <div className="relative shrink-0 select-none">
                    <motion.div
                      className="absolute -inset-[2px] rounded-full bg-gradient-to-tr from-emerald-400 via-sky-400 to-emerald-300 transform-gpu"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      style={{ willChange: "transform" }}
                    />
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gray-950 overflow-hidden bg-gray-800 shadow-lg">
                      <Image
                        src={PROFILE_IMAGE}
                        alt="Navaneethan KV"
                        fill
                        className="object-cover object-top"
                        sizes="64px"
                        priority
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-gray-950 shadow-sm" />
                  </div>

                  {/* Clean Identity Hierarchy */}
                  <div className="min-w-0 flex-1">
                    <h3
                      id="welcome-modal-title"
                      className="font-serif text-2xl text-white tracking-tight leading-tight truncate"
                    >
                      Navaneethan KV
                    </h3>
                    <p className="text-xs font-semibold text-emerald-300 mt-1">
                      Front-End Developer · Angular &amp; React
                    </p>
                    <p className="text-[11.5px] text-white/55 mt-0.5 truncate">
                      Associate Software Analyst @ <span className="text-white/80 font-medium">Agilysys</span>
                    </p>
                  </div>
                </div>

                {/* Full-width concise bio for clean wrapping */}
                <p className="text-xs text-white/70 leading-relaxed mt-4">
                  Building fast, scalable web apps with Angular, React &amp; Next.js — from enterprise booking platforms to modern UI systems.
                </p>
              </div>

              {/* Key Highlights List Box */}
              <div className="relative z-10 p-4 rounded-2xl bg-white/[0.04] border border-white/10 mb-6 space-y-2.5">
                <span className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-wider block">
                  EXPERTISE
                </span>

                <div className="space-y-2 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><strong className="text-white">20% Faster Page Loads</strong> through targeted performance optimizations</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Production grade</span> <strong className="text-white">Angular &amp; React.js</strong> Development
                  </div>

                  <div className="flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-purple-400 shrink-0" />
                    <span><strong className="text-white">Scalable Architecture</strong> &amp; Micro-Frontends</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons (2-column Row on all screens) */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-3">
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNavigate("projects")}
                  className="w-full py-3 px-2.5 sm:px-4 rounded-xl bg-emerald-50 hover:bg-white text-emerald-950 text-xs font-bold transition duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer shadow-lg"
                >
                  <span className="truncate">View Projects</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNavigate("contact")}
                  className="w-full py-3 px-2.5 sm:px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Get in Touch</span>
                </motion.button>
              </div>

              {/* Footer Spec */}
              <div className="relative z-10 mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3 text-[10.5px] font-mono text-white/50">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Front-End Developer | Chennai
                </span>
                <span className="text-white/40 font-bold uppercase tracking-wider">Open to Remote &amp; Chennai-based Roles</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
