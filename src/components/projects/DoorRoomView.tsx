"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  GitBranch,
  Menu,
  X,
} from "lucide-react";
import { DOORS, type DoorSpec } from "@/data/doors";
import type { ProjectCaseStudy } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { EASE_EDITORIAL } from "@/lib/motion";
import { StudioDisplayMockup } from "./StudioDisplayMockup";

interface DoorRoomViewProps {
  door: DoorSpec;
  projects: ProjectCaseStudy[];
  onBackToCorridor?: () => void;
  onSelectDoorInRoom?: (door: DoorSpec) => void;
}

export function DoorRoomView({
  door,
  projects,
  onBackToCorridor,
  onSelectDoorInRoom,
}: DoorRoomViewProps) {
  const [stuck, setStuck] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [localTime, setLocalTime] = useState("--:--");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const t = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        const d = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(new Date());
        setLocalTime(`${t} · ${d}`);
      } catch {
        setLocalTime("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Room Entrance Curtain Veil (fades out on mount) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
        className="pointer-events-none fixed inset-0 z-50 bg-[var(--bg-room)]"
      />

      {/* Sticky Room Navigation Header (.rn) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          stuck
            ? "border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/95 py-3 shadow-xs backdrop-blur-md"
            : "bg-[var(--bg-primary)] py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 pl-4 pr-12 sm:pl-8 sm:pr-16 lg:pl-14">
          {/* Mobile / Tablet: Back Pill on Left */}
          <div className="flex items-center gap-2 xl:hidden">
            {onBackToCorridor ? (
              <button
                type="button"
                onClick={onBackToCorridor}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to the doors</span>
              </button>
            ) : (
              <Link
                href="/#corridor"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to the doors</span>
              </Link>
            )}
          </div>

          {/* Desktop (>=1200px): Inline Room Nav across all 5 Doors */}
          <nav
            aria-label="Chamber navigation"
            className="hidden items-center gap-6 xl:flex"
          >
            {DOORS.map((other) => {
              const isCurrent = other.slug === door.slug;
              const cls = `text-[15px] transition-opacity ${
                isCurrent
                  ? "font-medium text-[var(--text-primary)] underline decoration-1 underline-offset-[0.35em]"
                  : "text-[var(--text-primary)] opacity-65 hover:opacity-100"
              }`;

              if (onSelectDoorInRoom) {
                return (
                  <button
                    key={other.id}
                    type="button"
                    onClick={() => onSelectDoorInRoom(other)}
                    className={cls}
                  >
                    {other.shortTitle}
                  </button>
                );
              }
              return (
                <Link key={other.id} href={`/doors/${other.slug}`} className={cls}>
                  {other.shortTitle}
                </Link>
              );
            })}
          </nav>

          {/* Right: Eclipse Switch + Local Time Pill (Desktop) + Menu Pill (Mobile/Tablet) */}
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)] tabular-nums xl:inline-flex">
              Local time · {localTime}
            </span>

            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              aria-label="Open chamber menu"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-xs font-medium xl:hidden"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Chamber Menu Drawer */}
      {mobileMenu && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#141210] p-6 text-[#EDE6D8]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#858585]">
              CHAMBERS // {PROFILE.fullName}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenu(false)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-mono-tech text-xs uppercase"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>
          </div>
          <nav className="flex flex-col gap-3">
            {DOORS.map((d) => (
              <Link
                key={d.id}
                href={`/doors/${d.slug}`}
                onClick={(e) => {
                  setMobileMenu(false);
                  if (onSelectDoorInRoom) {
                    e.preventDefault();
                    onSelectDoorInRoom(d);
                  }
                }}
                className="flex items-baseline gap-4 py-1 font-display text-2xl font-semibold text-white"
              >
                <span className="font-mono-tech text-xs text-[#858585]">
                  {d.number}
                </span>
                <span>{d.title}</span>
              </Link>
            ))}
          </nav>
          <p className="font-mono-tech text-xs text-[#858585]">
            BLR · {localTime}
          </p>
        </div>
      )}

      {/* Main Room Exhibition Content */}
      <main className="mx-auto max-w-[88rem] px-4 pt-10 pb-28 sm:px-8 lg:px-14 lg:pt-14 xl:pl-52 xl:pr-16">
        {/* Oversized Room Intro (.intro) */}
        <section className="flex flex-col gap-5 pb-10 lg:pb-14">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              DOOR {door.number} {"//"} {door.telemetryCode}
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              · {projects.length}{" "}
              {projects.length === 1 ? "CASE STUDY" : "CASE STUDIES"}
            </span>
          </div>

          <h1
            className="font-display font-semibold tracking-[-0.025em] text-[var(--text-primary)]"
            style={{
              fontSize: "clamp(38px, 7.8vw, 100px)",
              lineHeight: 0.95,
            }}
          >
            {door.title}
          </h1>

          <p className="max-w-[54ch] text-[17px] leading-[1.55] text-[var(--text-secondary)]">
            {door.description}
          </p>

          <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
            {door.highlights.map((hl) => (
              <li
                key={hl}
                className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sticky Stacking Card Deck (.stack & .card) */}
        <section aria-label="Projects in this discipline" className="space-y-8 lg:space-y-12">
          {projects.map((project, idx) => {
            const flip = idx % 2 === 1;
            const scaleFactor = Math.max(0.94, 1 - idx * 0.012);

            return (
              <article
                key={project.slug}
                style={
                  {
                    "--i": idx,
                    top: `calc(76px + ${idx} * 14px)`,
                    transformOrigin: "top center",
                  } as React.CSSProperties
                }
                className="group relative rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-editorial)] transition-transform duration-500 lg:sticky"
              >
                <div
                  className={`grid items-center gap-8 p-6 sm:p-10 lg:min-h-[min(calc(100vh-128px),640px)] lg:gap-10 lg:px-12 lg:py-12 ${
                    flip ? "lg:grid-cols-12" : "lg:grid-cols-12"
                  }`}
                  style={{
                    transform: `scale(${scaleFactor})`,
                  }}
                >
                  {/* Project Copy Column */}
                  <div
                    className={`flex flex-col items-start lg:col-span-5 ${
                      flip ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        {project.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[1px] w-5 bg-[var(--border-strong)]"
                      />
                      <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        {project.statusNote}
                      </span>
                    </div>

                    <h2
                      className="mt-4 font-display font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
                      style={{
                        fontSize: "clamp(28px, 3.2vw, 44px)",
                        lineHeight: 1.04,
                      }}
                    >
                      {project.title}
                    </h2>

                    <p className="mt-3 text-[15px] text-[var(--text-muted)]">
                      {project.primaryDomain} · {project.year}
                    </p>

                    <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bg-primary)] transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <span>Open Case Study</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={project.links.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      {project.links.liveUrl && (
                        <a
                          href={project.links.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D] bg-[#C8A45D] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#141210] transition-colors hover:bg-[#E4CA92]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* 3D CSS Apple Studio Display Mockup Column */}
                  <div
                    className={`lg:col-span-7 ${
                      flip ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <StudioDisplayMockup project={project} flip={flip} />
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Desktop Floating Bottom-Left "Back to the doors" Pill (.backd) */}
      <div className="hidden xl:block">
        {onBackToCorridor ? (
          <button
            type="button"
            onClick={onBackToCorridor}
            className="group fixed bottom-6 left-6 z-[60] inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-5 text-xs font-medium text-[var(--bg-primary)] shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.03]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to the doors</span>
          </button>
        ) : (
          <Link
            href="/#corridor"
            className="group fixed bottom-6 left-6 z-[60] inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-5 text-xs font-medium text-[var(--bg-primary)] shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.03]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to the doors</span>
          </Link>
        )}
      </div>
    </div>
  );
}
