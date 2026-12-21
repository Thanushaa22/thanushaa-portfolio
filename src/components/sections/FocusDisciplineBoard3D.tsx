"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EASE_EDITORIAL } from "@/lib/motion";

export function FocusDisciplineBoard3D() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tilt, setTilt] = useState({ rx: 4, ry: -5 });
  const [sheen, setSheen] = useState({ x: 35, y: 25 });

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.heroRotatingRoles.length);
    }, 2600);
    return () => clearInterval(id);
  }, [paused]);

  const activeRole = PROFILE.heroRotatingRoles[roleIdx];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 16,
      ry: (nx - 0.5) * 18,
    });
    setSheen({ x: nx * 100, y: ny * 100 });
  };

  const handlePointerEnter = () => {
    setPaused(true);
    setHovering(true);
  };

  const handlePointerLeave = () => {
    setPaused(false);
    setHovering(false);
    setTilt({ rx: 4, ry: -5 });
    setSheen({ x: 35, y: 25 });
  };

  return (
    <motion.div
      ref={boardRef}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mt-7 w-full max-w-[470px]"
      style={{ perspective: "1200px" }}
    >
      <button
        type="button"
        onClick={() =>
          setRoleIdx((prev) => (prev + 1) % PROFILE.heroRotatingRoles.length)
        }
        data-cursor="Flip Page"
        aria-label="Cycle through Thanusha's engineering disciplines"
        className="group relative w-full text-left focus:outline-none"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hovering ? "-2px" : "0px"})`,
          transition: hovering
            ? "transform 0.14s ease-out"
            : "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* 3D Soft Grounded Cast Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 -bottom-4 h-7 rounded-full blur-lg"
          style={{
            transform: "translateZ(-28px)",
            background:
              "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.55) 0%, transparent 75%)",
          }}
        />

        {/* Physical 3D Stacked Backboard & Layered Calendar Pages */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-5 -bottom-3 rounded-2xl border border-[#C8A45D]/20 bg-[var(--bg-subtle)] shadow-lg"
          style={{ transform: "translateZ(-18px)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1.5 top-4 -bottom-1.5 rounded-2xl border border-[#C8A45D]/28 bg-[var(--bg-card)] shadow-md"
          style={{ transform: "translateZ(-9px)" }}
        />

        {/* Sculpted 3D Champagne-Brass Spiral Rings (Front Z-Plane) */}
        <div
          aria-hidden="true"
          className="relative z-30 mx-auto -mb-3 flex w-[84%] justify-between px-2"
          style={{ transform: "translateZ(20px)" }}
        >
          {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
            <span
              key={ring}
              className="relative flex h-5 w-2.5 flex-col items-center"
            >
              {/* Brass ring wire */}
              <span
                className="h-full w-full rounded-full border border-[#F5E6B8]/70 shadow-[0_3px_8px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(90deg, #7A5A1E 0%, #F5E6B8 46%, #B58C38 100%)",
                }}
              />
            </span>
          ))}
        </div>

        {/* Main Extruded 3D Housing + Hinged Front Flip Page */}
        <div
          className="relative overflow-hidden rounded-2xl border border-[#C8A45D]/40 bg-[var(--bg-elevated)] px-5 pt-6 pb-4 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65)]"
          style={{
            transformStyle: "preserve-3d",
            transform: "translateZ(4px)",
          }}
        >
          {/* Specular Lighting Glare Tracking Pointer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovering ? 0.9 : 0.35,
              background: `radial-gradient(circle 220px at ${sheen.x}% ${sheen.y}%, rgba(228, 202, 146, 0.14), transparent 72%)`,
            }}
          />

          {/* Top Edge Metallic Specular Rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5E6B8]/45 to-transparent"
          />

          {/* Recessed Spiral Punch Holes */}
          <div
            aria-hidden="true"
            className="relative z-10 mx-auto mb-3.5 flex w-[88%] justify-between px-1.5"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((hole) => (
              <span
                key={hole}
                className="h-2 w-2 rounded-full border border-[#C8A45D]/30 bg-[#0D0B0A] shadow-[inset_0_1px_2px_rgba(0,0,0,0.85)]"
              />
            ))}
          </div>

          {/* Bezel Header Strip */}
          <div className="relative z-10 flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                FOCUS DISCIPLINE
              </span>
            </div>
            <span className="font-mono-tech text-[11px] font-medium text-[#C8A45D] tabular-nums">
              {activeRole.index} / 0{PROFILE.heroRotatingRoles.length}
            </span>
          </div>

          {/* 3D Mechanical Hinged Flip Page Slot */}
          <div
            className="relative z-10 mt-3.5 min-h-[54px] overflow-hidden"
            style={{ perspective: "900px", transformStyle: "preserve-3d" }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.label}
                initial={{ rotateX: -88, y: 10, opacity: 0 }}
                animate={{ rotateX: 0, y: 0, opacity: 1 }}
                exit={{ rotateX: 88, y: -10, opacity: 0 }}
                transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                style={{
                  transformOrigin: "top center",
                  backfaceVisibility: "hidden",
                }}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-3"
              >
                <span className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {activeRole.label}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {activeRole.code}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subtle Tactile Step Progress Pips */}
          <div
            aria-hidden="true"
            className="relative z-10 mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5"
          >
            <div className="flex items-center gap-1.5">
              {PROFILE.heroRotatingRoles.map((r, i) => (
                <span
                  key={r.index}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === roleIdx
                      ? "w-5 bg-[#C8A45D]"
                      : "w-1.5 bg-[var(--border-strong)]"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              CLICK TO FLIP
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}
