"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_EDITORIAL } from "@/lib/motion";
import { HeroPortrait3D } from "./HeroPortrait3D";
import { FocusDisciplineBoard3D } from "./FocusDisciplineBoard3D";

interface HeroSectionProps {
  onOpenAbilityCard: () => void;
}

export function HeroSection({ onOpenAbilityCard }: HeroSectionProps) {

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-arch-grid px-4 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-14"
    >
      {/* Main 2-Column Editorial Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="mb-5 inline-flex items-center gap-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#C8A45D]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              {PROFILE.roleBadge} · {PROFILE.educationHighlight}
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              className="font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--text-primary)] sm:text-7xl xl:text-[5.25rem]"
            >
              {PROFILE.headlinePrimary}
            </motion.h1>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_EDITORIAL }}
            className="mt-3 font-display text-2xl font-medium leading-[1.15] tracking-tight text-[var(--text-secondary)] sm:text-4xl xl:text-[2.5rem]"
          >
            I build{" "}
            <span className="text-luxury-gold">
              intelligent digital experiences.
            </span>
          </motion.h2>

          {/* Interactive 3D Stacked Focus Discipline Flip-Board */}
          <FocusDisciplineBoard3D />

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE_EDITORIAL }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* Editorial Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: EASE_EDITORIAL }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#corridor"
              cursorText="See Doors"
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-primary)] shadow-md transition-opacity hover:opacity-90"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.resumePath}
              download="Thanusha_M_Resume.pdf"
              cursorText="PDF Resume"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Borderless 3D + Liquid Trail Portrait */}
        <div className="lg:col-span-5">
          <HeroPortrait3D onOpenAbilityCard={onOpenAbilityCard} />
        </div>
      </div>

      {/* Bottom 3-Column Editorial Metadata Strip */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
        <span>{PROFILE.availabilityShort}</span>
        <span className="hidden sm:inline">{PROFILE.location}</span>
        <a
          href="#corridor"
          className="inline-flex items-center gap-2 text-[var(--text-primary)] transition-opacity hover:opacity-75"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
