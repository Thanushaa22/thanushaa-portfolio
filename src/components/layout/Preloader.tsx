"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { BrandMonogram } from "@/components/ui/BrandMonogram";
import { EASE_EDITORIAL } from "@/lib/motion";

const PILL_CARDS = [
  { label: "Thanusha M", accent: true },
  { label: "Software Engineer", accent: false },
  { label: "Full-Stack Developer", accent: false },
  { label: "AI & GenAI Developer", accent: false },
  { label: "Creative Technologist", accent: false },
  { label: "Problem Solver", accent: false },
];

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activePill, setActivePill] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      window.sessionStorage.setItem("tm_preloader_seen", "1");
      return;
    }

    const seenInSession = window.sessionStorage.getItem("tm_preloader_seen") === "1";
    if (seenInSession) return;

    const seenEver = window.localStorage.getItem("tm_visited_before") === "1";
    const start = performance.now();
    const duration = seenEver ? 1300 : 2100;
    let rafId = 0;

    const initId = requestAnimationFrame(() => {
      setIsReturning(seenEver);
      setVisible(true);
      rafId = requestAnimationFrame(tick);
    });

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 2.3);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      const idx = Math.min(
        PILL_CARDS.length - 1,
        Math.floor(t * PILL_CARDS.length)
      );
      setActivePill(idx);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem("tm_preloader_seen", "1");
        window.localStorage.setItem("tm_visited_before", "1");
        setTimeout(() => setVisible(false), 260);
      }
    };

    return () => {
      cancelAnimationFrame(initId);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSkip = () => {
    window.sessionStorage.setItem("tm_preloader_seen", "1");
    window.localStorage.setItem("tm_visited_before", "1");
    setVisible(false);
  };

  const formattedCounter = String(progress).padStart(3, "0");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio loading sequence"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: EASE_EDITORIAL },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#141210] px-6 py-8 text-[#EDE6D8] sm:px-10 sm:py-10"
        >
          {/* Subtle architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(245,243,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.08) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BrandMonogram size={32} className="text-[#EDE6D8]" animated />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#CEC5B4]">
                OPENING UP THE WORK
              </span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border border-[#C8A45D]/40 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#EDE6D8] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
            >
              {isReturning ? "Skip Intro →" : "Skip →"}
            </button>
          </div>

          {/* Center Stacked Pill Deck (inspired by reference preloader) */}
          <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center justify-center gap-2.5">
            {PILL_CARDS.map((pill, idx) => {
              const revealed = idx <= activePill;
              const isCurrent = idx === activePill;
              return (
                <motion.div
                  key={pill.label}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{
                    opacity: revealed ? (isCurrent ? 1 : 0.45) : 0.14,
                    y: revealed ? 0 : 10,
                    scale: isCurrent ? 1.03 : 1,
                  }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className={`flex w-full max-w-sm items-center justify-between rounded-full border px-6 py-3 transition-colors ${
                    pill.accent && isCurrent
                      ? "border-[#C8A45D] bg-[#C8A45D] text-[#141210]"
                      : isCurrent
                        ? "border-[#C8A45D]/75 bg-[#C8A45D]/15 text-[#EDE6D8]"
                        : "border-white/15 bg-[#1E1B18] text-[#CEC5B4]"
                  }`}
                >
                  <span className="font-display text-base font-medium sm:text-lg">
                    {pill.label}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] opacity-60">
                    0{idx + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#938A7B]">
                {PROFILE.fullName.toUpperCase()} · {PROFILE.location.toUpperCase()}
              </p>
              <div className="font-display text-4xl font-semibold leading-none tracking-tight text-[#EDE6D8] tabular-nums sm:text-6xl">
                {formattedCounter}
                <span className="ml-1 text-base text-[#C8A45D]">%</span>
              </div>
            </div>
            <div className="h-[1.5px] w-full overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#C8A45D] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
