"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { TIMELINE_MILESTONES, type TimelineMilestone } from "@/data/timeline";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Mechanical 3D split-flap chronometer drum displaying the active milestone year.
 */
function OdometerYear3D({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <div
      aria-label={value}
      className="flex flex-wrap items-center gap-2 font-display text-5xl font-semibold leading-none tracking-tight text-[#EDE6D8] tabular-nums sm:gap-2.5 sm:text-6xl xl:text-7xl"
      style={{ perspective: "900px", transformStyle: "preserve-3d" }}
    >
      {chars.map((char, idx) => (
        <span
          key={idx}
          className="relative flex h-[1.22em] min-w-[0.78em] items-center justify-center overflow-hidden rounded-xl border border-[#C8A45D]/40 bg-gradient-to-b from-[#25201B] via-[#181512] to-[#100E0C] px-2 shadow-[0_14px_26px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(243,223,172,0.2)]"
          style={{ transform: "translateZ(18px)" }}
        >
          {/* Mechanical horizontal split-flap hinge line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[1px] bg-black/75 shadow-[0_1px_0_rgba(200,164,93,0.16)]"
          />

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={`${idx}-${char}`}
              initial={{ rotateX: -88, y: "35%", opacity: 0 }}
              animate={{ rotateX: 0, y: "0%", opacity: 1 }}
              exit={{ rotateX: 88, y: "-35%", opacity: 0 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.04,
                ease: EASE_EDITORIAL,
              }}
              style={{
                transformOrigin: "center center",
                backfaceVisibility: "hidden",
              }}
              className="relative z-10 inline-block"
            >
              {char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </div>
  );
}

/**
 * Interactive 3D Architectural Milestone Slab rising in Z-depth when active.
 */
function MilestoneCard3D({
  milestone,
  idx,
  isActive,
  onSelect,
  setRef,
}: {
  milestone: TimelineMilestone;
  idx: number;
  isActive: boolean;
  onSelect: () => void;
  setRef: (el: HTMLDivElement | null) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [sheen, setSheen] = useState({ x: 30, y: 25 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 9,
      ry: (nx - 0.5) * 11,
    });
    setSheen({ x: nx * 100, y: ny * 100 });
  };

  const handlePointerLeave = () => {
    setHovering(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const rx = hovering ? tilt.rx : isActive ? 2 : -2.5;
  const ry = hovering ? tilt.ry : isActive ? -2.5 : -4;
  const tz = hovering ? 20 : isActive ? 12 : -24;
  const scale = hovering ? 1.01 : isActive ? 1 : 0.96;

  return (
    <div
      ref={setRef}
      onClick={onSelect}
      className={`relative cursor-pointer py-5 transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-50 hover:opacity-85"
      }`}
      style={{ perspective: "1200px" }}
    >
      {/* 3D Illuminated Node Beacon on Vertical Rail */}
      <span
        aria-hidden="true"
        className={`absolute top-12 -left-[26px] z-20 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[38px] ${
          idx === 0 ? "top-11" : ""
        } ${
          isActive
            ? "scale-125 border-[#F3DFAC] bg-[#C8A45D] shadow-[0_0_22px_rgba(200,164,93,0.75)]"
            : "border-[var(--border-strong)] bg-[var(--bg-primary)]"
        }`}
      />

      {/* 3D Rotated Chapter Slab */}
      <div
        ref={cardRef}
        onPointerEnter={() => setHovering(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          transform: `translateZ(${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`,
          transition: hovering
            ? "transform 0.14s ease-out"
            : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Physical Extruded Stacked Depth Backplate */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-2 top-3 -bottom-2.5 rounded-[22px] border transition-colors duration-300 ${
            isActive
              ? "border-[#C8A45D]/35 bg-[#100E0C]/85"
              : "border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
          }`}
          style={{ transform: "translateZ(-12px)" }}
        />

        {/* Primary Slab Face */}
        <div
          className={`relative rounded-[22px] border p-6 transition-all duration-300 sm:p-8 ${
            isActive
              ? "border-[#C8A45D]/55 bg-[var(--bg-elevated)] shadow-[0_28px_56px_-18px_rgba(0,0,0,0.68),0_0_28px_rgba(200,164,93,0.08)]"
              : "border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-editorial)]"
          }`}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Dynamic Champagne Specular Glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[21px] transition-opacity duration-300"
            style={{
              opacity: hovering ? 0.9 : isActive ? 0.45 : 0,
              background: `radial-gradient(circle 260px at ${sheen.x}% ${sheen.y}%, rgba(228,202,146,0.14), transparent 72%)`,
            }}
          />

          {/* Raised Header Meta Row */}
          <div
            className="relative z-10 flex flex-wrap items-center justify-between gap-2"
            style={{ transform: "translateZ(12px)" }}
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C8A45D]">
              {milestone.index} {"//"} {milestone.period}
            </span>
            {milestone.badge && (
              <span
                className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "border-[#C8A45D] bg-[#C8A45D] text-[#141210] shadow-md"
                    : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                }`}
              >
                {milestone.badge}
              </span>
            )}
          </div>

          {/* Protruding Title & Organization */}
          <div
            className="relative z-10"
            style={{ transform: "translateZ(16px)" }}
          >
            <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              {milestone.title}
            </h3>
            <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              {milestone.organization}
              {milestone.location ? ` · ${milestone.location}` : ""}
            </p>
          </div>

          {milestone.type === "internship" && (
            <div
              className="relative z-10 mt-3"
              style={{ transform: "translateZ(13px)" }}
            >
              <span className="inline-flex items-center rounded-md border border-[#C8A45D]/40 bg-[#C8A45D]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] text-[#C8A45D]">
                Internship
              </span>
            </div>
          )}

          <p
            className="relative z-10 mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            style={{ transform: "translateZ(10px)" }}
          >
            {milestone.summary}
          </p>

          <ul
            className="relative z-10 mt-5 space-y-2"
            style={{ transform: "translateZ(14px)" }}
          >
            {milestone.highlights.map((hl) => (
              <li
                key={hl}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CareerTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [plaqueHover, setPlaqueHover] = useState(false);
  const [plaqueTilt, setPlaqueTilt] = useState({ rx: 4, ry: -6 });
  const plaqueRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        {
          rootMargin: "-36% 0px -44% 0px",
          threshold: 0.1,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const current = TIMELINE_MILESTONES[activeIndex] ?? TIMELINE_MILESTONES[0];
  const progressPct = ((activeIndex + 1) / TIMELINE_MILESTONES.length) * 100;

  const handlePlaqueMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = plaqueRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setPlaqueTilt({
      rx: (0.5 - ny) * 14,
      ry: (nx - 0.5) * 16,
    });
  };

  return (
    <section
      id="story"
      className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Sticky Left Column: 3D Chronometer Plaque & Split-Flap Year */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 z-20 rounded-2xl bg-[var(--bg-primary)]/95 py-4 backdrop-blur-md lg:bg-transparent lg:py-0 lg:backdrop-blur-none">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
                04 // MY STORY
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Every line of code{" "}
                <span className="text-luxury-gold">has a story.</span>
              </h2>

              {/* 3D Interactive Chronometer Year Housing */}
              <div
                ref={plaqueRef}
                onPointerEnter={() => setPlaqueHover(true)}
                onPointerMove={handlePlaqueMove}
                onPointerLeave={() => {
                  setPlaqueHover(false);
                  setPlaqueTilt({ rx: 4, ry: -6 });
                }}
                className="mt-7 max-w-[430px]"
                style={{ perspective: "1100px" }}
              >
                <div
                  className="relative"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateX(${plaqueTilt.rx}deg) rotateY(${plaqueTilt.ry}deg)`,
                    transition: plaqueHover
                      ? "transform 0.14s ease-out"
                      : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* Grounded Floor Cast Shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 -bottom-5 h-6 rounded-full blur-lg"
                    style={{
                      transform: "translateZ(-26px)",
                      background:
                        "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, transparent 75%)",
                    }}
                  />

                  {/* Extruded Chronometer Under-Plinth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-3 -bottom-2.5 rounded-2xl border border-[#C8A45D]/25 bg-[#100E0C]/85"
                    style={{ transform: "translateZ(-14px)" }}
                  />

                  {/* Front Brushed Chronometer Plate */}
                  <div
                    className="relative rounded-2xl border border-[#C8A45D]/40 bg-[var(--bg-elevated)] p-5 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.68)] sm:p-6"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <OdometerYear3D value={current.displayYear} />

                    <div
                      className="mt-5 flex items-center justify-between font-mono-tech text-xs text-[var(--text-secondary)] tabular-nums"
                      style={{ transform: "translateZ(10px)" }}
                    >
                      <span>{current.period}</span>
                      <span className="text-[#C8A45D]">
                        {current.index} / 0{TIMELINE_MILESTONES.length}
                      </span>
                    </div>
                    <div
                      className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]"
                      style={{ transform: "translateZ(8px)" }}
                    >
                      <div
                        className="h-full bg-[#C8A45D] transition-all duration-500 ease-out"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>

                    <p
                      className="mt-4 hidden text-sm text-[var(--text-secondary)] lg:block"
                      style={{ transform: "translateZ(12px)" }}
                    >
                      <strong className="font-semibold text-[var(--text-primary)]">
                        {current.organization}
                      </strong>
                      {current.location ? ` · ${current.location}` : ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Depth-Layered Editorial Rail */}
          <div className="relative pl-7 sm:pl-11 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-2 w-[2px] bg-gradient-to-b from-[#C8A45D]/50 via-[var(--border-strong)] to-[#C8A45D]/40 sm:left-3"
            />

            <div className="space-y-4">
              {TIMELINE_MILESTONES.map((milestone, idx) => (
                <MilestoneCard3D
                  key={milestone.id}
                  milestone={milestone}
                  idx={idx}
                  isActive={idx === activeIndex}
                  onSelect={() => setActiveIndex(idx)}
                  setRef={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
