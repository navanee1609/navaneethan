'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FaLinkedin } from 'react-icons/fa';
import { Rocket } from 'lucide-react';
import Image from 'next/image';
import SparkleIcon from "@/assets/icons/star.svg";
import { PROFILE_IMAGE, RESUME_PDF } from "@/constants";
import { ResumeViewer } from "@/components/ResumeViewer";
import grainImage from "@/assets/images/grain.jpg";
import { useScrollLock } from "@/hooks/useScrollLock";

const PROGRESS_RADIUS = 19;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;

export const FixedChatIcon = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [isResumeExpanded, setIsResumeExpanded] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const checkScroll = () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        setIsPastHero(rect.top <= window.innerHeight * 0.65);
      } else {
        setIsPastHero(window.scrollY > window.innerHeight * 0.5);
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModal = () => setModalOpen(true);
  const closeModal = () => {
    setModalOpen(false);
    setIsResumeExpanded(false);
  };

  useEffect(() => {
    // Show "Connect with me! 👋" pill tooltip after 5.5 seconds (right after Welcome Toast auto-dismisses)
    const timer = setTimeout(() => {
      if (!isModalOpen) setShowTooltip(true);
    }, 5500);

    return () => {
      clearTimeout(timer);
    };
  }, [isModalOpen]);

  useScrollLock(isModalOpen);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }

      if (e.key === 'Tab') {
        if (!modalRef.current) return;
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (!firstElement) return;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    const timer = setTimeout(() => {
      if (modalRef.current) {
        const firstButton = modalRef.current.querySelector('button');
        if (firstButton) firstButton.focus();
      }
    }, 100);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isModalOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {/* Floating Tooltip */}
      <AnimatePresence>
        {showTooltip && !isModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className={`absolute ${isPastHero ? "bottom-[128px]" : "bottom-20"
              } right-0 bg-gray-900 border border-white/20 rounded-2xl px-3.5 py-2 text-[12px] font-semibold text-white shadow-xl shadow-black/40 flex items-center gap-1.5 whitespace-nowrap z-50 cursor-pointer pointer-events-auto transition-[bottom] duration-300`}
            onClick={openModal}
            whileHover={{ y: -2 }}
          >
            <div className="absolute bottom-[-6px] right-[22px] w-3 h-3 bg-gray-900 border-r border-b border-white/20 rotate-45" />
            <span className="flex h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>Let&apos;s build something great! 👋</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <>
            {/* Backdrop Layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-md pointer-events-auto"
            />

            {/* Modal Dialog Container */}
            <div
              className={`fixed inset-0 z-[9999] flex p-2.5 sm:p-4 md:p-6 pointer-events-none ${isResumeExpanded
                ? 'items-center justify-center'
                : 'items-center justify-center md:items-end md:justify-end'
                }`}
            >
              {/* Modal Card */}
              <motion.div
                ref={modalRef}
                data-scroll-lock="true"
                role="dialog"
                aria-modal="true"
                aria-labelledby="chat-modal-title"
                className={`relative w-full ${isResumeExpanded
                  ? 'max-w-[96vw] md:w-[980px] lg:w-[1080px] h-[90vh] max-h-[820px]'
                  : 'max-w-[390px] md:w-[380px] max-h-[88vh]'
                  } bg-gray-900 border border-white/20 rounded-3xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden pointer-events-auto transition-all duration-300 ease-out`}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
              >
                {/* Background Grain Texture matching Application Modals */}
                <div
                  className="absolute inset-0 opacity-5 pointer-events-none"
                  style={{
                    backgroundImage: `url(${grainImage.src})`,
                    zIndex: 0,
                  }}
                />

                {/* Close Button */}
                <button
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-40 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/70 hover:text-white transition-all duration-300 cursor-pointer shadow-md backdrop-blur-md"
                  onClick={closeModal}
                  aria-label="Close details modal"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="flex flex-col md:flex-row w-full h-full min-h-0 overflow-hidden">
                  {/* Left Profile Section */}
                  <div className={`w-full ${isResumeExpanded
                    ? 'hidden md:flex md:w-[360px] lg:w-[380px] shrink-0 border-b md:border-b-0 md:border-r border-white/10'
                    : 'flex'
                    } p-5 sm:p-6 flex-col gap-4 relative z-10 overflow-y-auto`}>
                    {/* Header Row */}
                    <div className="flex flex-col items-start gap-4 mb-2 pr-7">
                      <div className="flex items-start gap-3.5 w-full">
                        {/* Avatar with animated story ring */}
                        <div className="relative shrink-0 select-none">
                          <motion.div
                            className="absolute -inset-[2px] rounded-full bg-gradient-to-tr from-emerald-300 via-sky-400 to-emerald-300 transform-gpu"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            style={{ willChange: "transform" }}
                          />
                          <div className="relative w-[68px] h-[68px] rounded-full overflow-hidden border-[2.5px] border-gray-800 bg-gray-900 shadow-md">
                            <Image
                              src={PROFILE_IMAGE}
                              alt="Navaneethan KV"
                              fill
                              className="object-cover object-top"
                              sizes="68px"
                            />
                          </div>
                          {/* Instagram Active Now Dot */}
                          <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-gray-900 shadow-sm" />
                        </div>

                        {/* Name + Verified Badge + Title */}
                        <div className="flex-1 min-w-0 pt-1">
                          <div className="flex items-center gap-1.5 mb-1">
                            <h2 id="chat-modal-title" className="text-[17px] font-bold text-white tracking-tight">Navaneethan KV</h2>
                            <span className="flex h-4 w-4 rounded-full bg-emerald-500 items-center justify-center text-white shrink-0 shadow-[0_0_6px_rgba(16,185,129,0.4)] select-none">
                              <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                          </div>

                          <p className="text-[12px] leading-relaxed text-white/50 mb-2.5">
                            Front-End Developer (Angular & React) <span className="text-emerald-300 font-medium">@ Agilysys</span>
                          </p>

                          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/5 text-[10px] text-white/40 hover:bg-white/[0.08] transition-colors duration-300 select-none">
                            <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                            <span>Chennai, India</span>
                          </div>
                        </div>
                      </div>

                      {/* Direct Call / Email pills */}
                      <div className="flex flex-wrap gap-2 w-full mt-1">
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={() => window.location.href = 'tel:6380939303'}
                          className="group/call flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 py-2 text-[10.5px] font-semibold text-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.04)] transition-all duration-300 hover:border-emerald-300/40 hover:bg-emerald-400/10 hover:text-white cursor-pointer"
                        >
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-300 text-gray-950 transition-transform duration-300 group-hover/call:rotate-12">
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.4}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-1.068-.63-2.02-1.587-2.449a15.34 15.34 0 01-4.26-2.95 15.34 15.34 0 01-2.95-4.26c-.429-.957-1.381-1.587-2.449-1.587H6.75a2.25 2.25 0 00-2.25 2.25v1.372z" />
                            </svg>
                          </span>
                          <span className="tracking-wide">6380939303</span>
                        </motion.button>

                        <motion.a
                          whileTap={{ scale: 0.97 }}
                          href="mailto:navaneethankv16@gmail.com"
                          className="group/email flex-1 inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 py-2 text-[10.5px] font-semibold text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.04)] transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-white"
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-300 text-gray-950 transition-transform duration-300 group-hover/email:rotate-12">
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0a2.25 2.25 0 00-2.25-2.25h-15a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 7.5-9.75-7.5" />
                            </svg>
                          </span>
                          <span className="truncate tracking-wide text-[10px]">Email Me</span>
                        </motion.a>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="relative h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-1" />

                    {/* Availability Block */}
                    <div className="mb-2 overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-3.5 sm:p-4 shadow-inner">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                          Available for Front-End Work
                        </span>
                      </div>

                      <p className="text-[12px] leading-[1.6] text-white/70 mb-3">
                        I build fast, accessible web interfaces with Angular and React — clean component architecture, thoughtful motion, and production-ready code.
                      </p>

                      {/* Quick Shortcut Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5">
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setIsResumeExpanded(!isResumeExpanded)}
                          className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border ${isResumeExpanded
                            ? 'border-cyan-300 bg-cyan-400/20 text-white shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                            : 'border-cyan-400/20 bg-cyan-400/5 hover:border-cyan-300/40 hover:bg-cyan-400/10 text-cyan-300'
                            } text-[10.5px] font-semibold transition-all duration-300 cursor-pointer shadow-sm`}
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                          </svg>
                          <span>{isResumeExpanded ? 'Hide Resume' : 'View Resume'}</span>
                        </motion.button>

                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          onClick={() => {
                            const el = document.getElementById('projects');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                            closeModal();
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-emerald-400/20 bg-emerald-400/5 hover:border-emerald-300/40 hover:bg-emerald-400/10 text-[10.5px] font-semibold text-emerald-300 transition-all duration-300 cursor-pointer shadow-sm"
                        >
                          <svg className="w-3.5 h-3.5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.24a6 6 0 00-4.76 4.76m8.88-8.88a6 6 0 00-4.76-4.76" />
                          </svg>
                          <span>Projects</span>
                        </motion.button>
                      </div>
                    </div>

                    {/* LinkedIn CTA Button */}
                    <motion.a
                      whileTap={{ scale: 0.98 }}
                      href="https://www.linkedin.com/in/navaneethan-k-v-546a9025b"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center justify-center w-full gap-2.5 px-6 py-3.5 bg-gradient-to-r from-emerald-500/10 to-sky-500/10 hover:from-emerald-500/20 hover:to-sky-500/20 border border-white/10 hover:border-emerald-300/40 rounded-2xl transition-all duration-300 overflow-hidden shadow-lg shadow-black/25"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      <FaLinkedin className="w-5 h-5 text-sky-400 relative z-10" />
                      <span className="text-[13px] font-bold text-white relative z-10">Connect on LinkedIn</span>
                      <svg className="w-3.5 h-3.5 text-white/40 group-hover:text-emerald-300 group-hover:translate-x-1 transition-all duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </motion.a>

                    {/* Bottom Note */}
                    <p className="text-center text-[9px] text-white/20 mt-4 tracking-widest uppercase">Typically replies within 24 hours</p>
                  </div>

                  {/* Right Resume Preview Section */}
                  {isResumeExpanded && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex-1 p-4 sm:p-6 bg-gray-900/90 backdrop-blur-md relative z-10 flex flex-col h-full min-h-0 overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-white/10 pr-8 sm:pr-10 shrink-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <button
                            onClick={() => setIsResumeExpanded(false)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-bold text-white transition-colors duration-200 cursor-pointer md:hidden shrink-0"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                            <span>Back</span>
                          </button>

                          <span className="hidden md:flex h-6 w-6 rounded-full bg-cyan-500/20 items-center justify-center text-cyan-300 shrink-0">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                            </svg>
                          </span>
                          <h3 className="text-[13.5px] sm:text-[14px] font-bold text-white tracking-tight whitespace-nowrap truncate">Resume Preview</h3>
                        </div>

                        {/* Icon-Only Action Buttons */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={RESUME_PDF}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Expand Resume (PDF)"
                            aria-label="Expand Resume (PDF)"
                            className="w-8 h-8 flex items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 transition-all duration-200"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                          </a>

                          <a
                            href={RESUME_PDF}
                            download="Navaneethan_KV_Resume.pdf"
                            title="Download Resume"
                            aria-label="Download Resume"
                            className="w-8 h-8 flex items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 hover:bg-emerald-400/20 text-emerald-300 transition-all duration-200"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                            </svg>
                          </a>
                        </div>
                      </div>

                      {/* Resume Viewer with Zoom and Contrast Controls */}
                      <div className="relative flex-1 w-full flex flex-col min-h-0 overflow-hidden">
                        <ResumeViewer />
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Trigger: Circular AI icon on Hero, combined AI + Back-to-Top pill from About onward */}
      <AnimatePresence mode="wait" initial={false}>
        {!isPastHero ? (
          <motion.button
            key="hero-chat-btn"
            onClick={openModal}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="relative group cursor-pointer"
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
            aria-label="Open contact modal"
          >
            <div className="absolute -inset-4 rounded-full border border-white/10 group-hover:border-emerald-300/30 transition-all duration-700 animate-[spin_10s_linear_infinite] transform-gpu" style={{ willChange: "transform" }} />
            <div className="absolute -inset-8 rounded-full border border-sky-400/10 group-hover:border-sky-400/20 transition-all duration-700 animate-[spin_15s_linear_infinite_reverse] transform-gpu" style={{ willChange: "transform" }} />
            <div className="absolute inset-0 rounded-full bg-emerald-300/20 blur-xl group-hover:bg-emerald-300/30 transition-all duration-500" />

            <div className="relative w-14 h-14 rounded-full bg-gray-800 border border-white/20 shadow-lg shadow-black/40 group-hover:shadow-emerald-300/20 group-hover:border-emerald-300/40 transition-all duration-300 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-300/10 to-sky-400/10" />
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `url(${grainImage.src})`,
                }}
              />
              <SparkleIcon className="w-6 h-6 text-emerald-300 relative z-10" />

              <motion.div
                className="absolute inset-1 z-20 pointer-events-none transform-gpu"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{ willChange: "transform" }}
              >
                <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-300 border-2 border-gray-800 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              </motion.div>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="scrolled-pill"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="flex flex-col items-center gap-1.5 p-1.5 rounded-full bg-gray-900/85 backdrop-blur-xl border border-white/20 shadow-2xl shadow-black/60"
          >
            {/* AI / Sparkle Modal Trigger */}
            <motion.button
              type="button"
              onClick={openModal}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              aria-haspopup="dialog"
              aria-expanded={isModalOpen}
              aria-label="Open contact modal"
              title="Connect with me"
              className="relative w-11 h-11 rounded-full bg-gray-800/90 hover:bg-gray-700/90 border border-white/15 hover:border-emerald-300/40 flex items-center justify-center cursor-pointer transition-colors overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-300/10 to-sky-400/10" />
              <SparkleIcon className="w-5 h-5 text-emerald-300 relative z-10" />
              <motion.div
                className="absolute inset-0.5 z-20 pointer-events-none transform-gpu"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{ willChange: "transform" }}
              >
                <div className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-emerald-300 border-[1.5px] border-gray-900 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
              </motion.div>
            </motion.button>

            <span className="h-px w-6 bg-white/15" aria-hidden="true" />

            {/* Back to Top with Circular Progress Ring */}
            <motion.button
              type="button"
              onClick={handleBackToTop}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Scroll back to top"
              title="Back to top"
              className="group relative w-11 h-11 rounded-full bg-gray-800/90 hover:bg-gray-700/90 border border-white/10 flex items-center justify-center text-white/80 hover:text-emerald-300 cursor-pointer transition-colors"
            >
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                viewBox="0 0 44 44"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="pillBackToTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="22"
                  cy="22"
                  r={PROGRESS_RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2.2"
                />
                <motion.circle
                  cx="22"
                  cy="22"
                  r={PROGRESS_RADIUS}
                  fill="none"
                  stroke="url(#pillBackToTopGrad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{
                    pathLength: smoothProgress,
                    strokeDasharray: PROGRESS_CIRCUMFERENCE,
                  }}
                />
              </svg>
              <Rocket className="w-[17px] h-[17px] relative z-10 -rotate-45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
