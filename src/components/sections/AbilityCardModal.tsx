"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { EASE_EDITORIAL } from "@/lib/motion";
import { AbilityCard3D } from "./AbilityCard3D";

export function AbilityCardShowcase({
  onOpenModal,
}: {
  onOpenModal: () => void;
}) {
  return (
    <section
      id="ability-card"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1380px] items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            03 // COLLECTIBLE IDENTITY
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            One card. Eleven systems shipped.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Move your cursor to bend the holographic foil, drag freely in 360°
            to inspect every angle, or click to reveal core engineering domains
            backed by real case studies—never arbitrary scores.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-primary)] transition-transform hover:scale-[1.02]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Inspect Fullscreen Card</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-6">
          <AbilityCard3D compact />
        </div>
      </div>
    </section>
  );
}

export function AbilityCardModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Thanusha M Interactive 3D Ability Card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-[96] flex flex-col items-center justify-center px-4 py-8 backdrop-blur-md"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, #24201C 0%, #100E0C 75%)",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ability card modal"
            className="absolute top-6 right-6 inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/35 bg-white/5 px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#EDE6D8] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>

          <motion.div
            key="card-stage"
            initial={{ scale: 0.9, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          >
            <AbilityCard3D />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
