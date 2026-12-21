"use client";

import React, { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DOORS, type DoorSpec } from "@/data/doors";
import { EASE_EDITORIAL } from "@/lib/motion";

interface ArchedDoorsWallProps {
  activeIndex: number;
  hoveredSlug: string | null;
  openingSlug: string | null;
  zoomOriginPct: number;
  onHoverDoor: (slug: string | null) => void;
  onSelectDoor: (door: DoorSpec, index: number, originPct: number) => void;
  onChangeActiveIndex: (index: number) => void;
}

export function ArchedDoorsWall({
  activeIndex,
  hoveredSlug,
  openingSlug,
  zoomOriginPct,
  onHoverDoor,
  onSelectDoor,
  onChangeActiveIndex,
}: ArchedDoorsWallProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const doorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollSourceRef = useRef<"user" | "program">("program");
  const dragRef = useRef<{
    down: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({
    down: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  useEffect(() => {
    const rail = railRef.current;
    const target = doorRefs.current[activeIndex];
    if (!rail || !target || rail.scrollWidth <= rail.clientWidth + 4) return;
    if (scrollSourceRef.current === "user") {
      scrollSourceRef.current = "program";
      return;
    }
    const offset =
      target.offsetLeft - (rail.clientWidth - target.clientWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, offset),
      behavior: "smooth",
    });
  }, [activeIndex]);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    doorRefs.current.forEach((node, idx) => {
      if (!node) return;
      const nodeCenter = node.offsetLeft + node.clientWidth / 2;
      const dist = Math.abs(center - nodeCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeIndex) {
      scrollSourceRef.current = "user";
      onChangeActiveIndex(closestIdx);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!railRef.current || e.pointerType !== "mouse") return;
    dragRef.current = {
      down: true,
      startX: e.clientX,
      scrollLeft: railRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.down || !railRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true;
      railRef.current.scrollLeft = dragRef.current.scrollLeft - dx;
    }
  };

  const handlePointerUp = () => {
    dragRef.current.down = false;
  };

  const triggerDoorClick = (door: DoorSpec, idx: number) => {
    if (dragRef.current.moved) return;
    let originPct = ((idx + 0.5) / DOORS.length) * 100;
    const stageRect = stageRef.current?.getBoundingClientRect();
    const doorRect = doorRefs.current[idx]?.getBoundingClientRect();
    if (stageRect && doorRect && stageRect.width > 0) {
      const centerX = doorRect.left + doorRect.width / 2 - stageRect.left;
      originPct = Math.max(5, Math.min(95, (centerX / stageRect.width) * 100));
    }
    onSelectDoor(door, idx, originPct);
  };

  const hoveredIndex = hoveredSlug
    ? DOORS.findIndex((d) => d.slug === hoveredSlug)
    : -1;
  const hoveredDoor = hoveredIndex >= 0 ? DOORS[hoveredIndex] : null;
  const isZooming = openingSlug !== null;
  // Place wall info panel on the opposite side of the hovered door across 5 doors
  const infoOnLeft = hoveredIndex >= 3;

  return (
    <div ref={stageRef} className="relative w-full overflow-hidden">
      {/* Gallery Wall Container with Coordinate-Centered Doorway Zoom */}
      <div
        className="relative mx-auto max-w-[1400px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: `${zoomOriginPct}% 55%`,
          transform: isZooming ? "scale(3.4)" : "scale(1)",
        }}
      >
        {/* Warm Architectural Gallery Overhead Halo Behind Doors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden transition-opacity duration-500 lg:block"
          style={{
            opacity: hoveredDoor ? 1 : 0.45,
            background: hoveredDoor
              ? `radial-gradient(circle 360px at ${((hoveredIndex + 0.5) / DOORS.length) * 100}% 42%, rgba(212, 175, 55, 0.28), transparent 72%)`
              : "radial-gradient(ellipse 75% 45% at 50% 35%, rgba(200, 164, 93, 0.10), transparent 75%)",
          }}
        />

        {/* Desktop Floating Wall Capability Info (#dinfo, visible in cleared wall space on hover) */}
        <AnimatePresence>
          {hoveredDoor && !isZooming && (
            <motion.div
              key={hoveredDoor.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className={`pointer-events-none absolute top-1/2 z-20 hidden w-[34%] max-w-[390px] -translate-y-1/2 lg:block ${
                infoOnLeft ? "left-10 xl:left-14" : "right-8 xl:right-12"
              }`}
            >
              <h3 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] xl:text-4xl">
                {hoveredDoor.title}
              </h3>
              <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                {hoveredDoor.tagline}
              </p>

              <ul className="mt-6 space-y-3">
                {hoveredDoor.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--text-secondary)] xl:text-[15px]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-[#141210] shadow-[0_0_12px_rgba(212,175,55,0.45)]">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Five True-3D Sculptural Fluted Arched Doors */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="no-scrollbar relative z-10 flex snap-x snap-mandatory items-end gap-6 overflow-x-auto px-6 pt-12 pb-0 sm:px-10 lg:grid lg:grid-cols-5 lg:gap-8 lg:overflow-visible lg:px-14 xl:gap-11"
        >
          {DOORS.map((door, idx) => {
            const isHovered = hoveredSlug === door.slug;
            const isOpening = openingSlug === door.slug;
            const dimmed =
              (hoveredDoor !== null && !isHovered && !isOpening) ||
              (isZooming && !isOpening);

            return (
              <div
                key={door.id}
                ref={(el) => {
                  doorRefs.current[idx] = el;
                }}
                className="relative flex shrink-0 snap-center flex-col items-center lg:w-full"
                style={{ perspective: "1450px" }}
              >
                {/* Grounded 3D Threshold Light Spill & Floor Cast Shadow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-1.5 h-5 w-[90%] rounded-full blur-md transition-all duration-500 ${
                    isHovered || activeIndex === idx
                      ? "opacity-90 scale-x-105"
                      : "opacity-35 scale-x-100"
                  }`}
                  style={{
                    background: isHovered
                      ? `radial-gradient(ellipse at center, ${door.glowColor}70 0%, rgba(0,0,0,0.65) 70%, transparent 100%)`
                      : "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, transparent 72%)",
                  }}
                />

                <button
                  type="button"
                  onMouseEnter={() => {
                    onHoverDoor(door.slug);
                    onChangeActiveIndex(idx);
                  }}
                  onMouseLeave={() => onHoverDoor(null)}
                  onFocus={() => {
                    onHoverDoor(door.slug);
                    onChangeActiveIndex(idx);
                  }}
                  onBlur={() => onHoverDoor(null)}
                  onClick={() => triggerDoorClick(door, idx)}
                  data-cursor="Click to enter"
                  aria-label={`Door ${door.number} — ${door.title}. Click to enter`}
                  className={`group relative h-[355px] w-[210px] rounded-t-[999px] border-[8px] border-b-0 bg-[#0D0B0A] p-0 text-left transition-all duration-500 focus:outline-none sm:h-[380px] sm:w-[225px] lg:h-[355px] lg:w-full xl:h-[395px] ${
                    dimmed ? "lg:opacity-[0.045]" : "opacity-100"
                  } ${
                    isHovered
                      ? "ring-1 ring-[#D4AF37]/75 ring-offset-2 ring-offset-[var(--bg-wall)]"
                      : "ring-1 ring-[#C8A45D]/22"
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    borderColor: door.frameColor,
                    transform: isHovered
                      ? "rotateX(2deg) translateY(-2px)"
                      : "rotateX(0deg) translateY(0px)",
                    boxShadow: isHovered
                      ? "0 34px 68px -16px rgba(212, 175, 55, 0.28), 0 28px 50px -18px rgba(0, 0, 0, 0.72), inset 0 14px 28px rgba(0,0,0,0.88), inset 10px 0 18px rgba(0,0,0,0.75)"
                      : "0 20px 38px -20px rgba(0, 0, 0, 0.56), inset 0 12px 24px rgba(0,0,0,0.82), inset 8px 0 14px rgba(0,0,0,0.68)",
                  }}
                >
                  {/* Deep Recessed Interior Threshold Chamber Lighting (Back Z-Plane) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-t-[999px] transition-opacity duration-500"
                    style={{
                      transform: "translateZ(-18px)",
                      background: isOpening
                        ? "radial-gradient(ellipse at 50% 45%, #F3DFAC 0%, #241C14 45%, #0D0B0A 88%)"
                        : `radial-gradient(ellipse at 72% 48%, ${door.glowColor}88 0%, ${door.accentColor}22 44%, #0D0B0A 82%)`,
                      opacity: isOpening ? 1 : isHovered ? 0.96 : 0.35,
                    }}
                  />

                  {/* Architectural Right Jamb Depth Wall Inside Niche */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[18%] right-0 bottom-0 w-3 bg-gradient-to-l from-black/75 via-[#1C1712]/70 to-transparent"
                    style={{ transform: "translateZ(-6px)" }}
                  />

                  {/* Brass Hinge Barrels Along Left Stile */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[34%] -left-[3px] z-20 h-6 w-1.5 rounded-r-sm bg-gradient-to-b from-[#F5E6B8] via-[#D4AF37] to-[#8C6B23] shadow-sm"
                    style={{ transform: "translateZ(8px)" }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[20%] -left-[3px] z-20 h-6 w-1.5 rounded-r-sm bg-gradient-to-b from-[#F5E6B8] via-[#D4AF37] to-[#8C6B23] shadow-sm"
                    style={{ transform: "translateZ(8px)" }}
                  />

                  {/* Swinging 3D Extruded Fluted Arch Door Leaf */}
                  <div
                    className="door-flutes relative z-10 flex h-full w-full flex-col items-center justify-start rounded-t-[999px] border border-[#D4AF37]/30 pt-[25%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: "preserve-3d",
                      backgroundColor: door.doorSurfaceColor,
                      transformOrigin: "left center",
                      transform: isOpening
                        ? "translateZ(6px) rotateY(-88deg)"
                        : isHovered
                          ? "translateZ(6px) rotateY(-22deg)"
                          : "translateZ(4px) rotateY(-4deg)",
                      boxShadow: isHovered
                        ? "14px 12px 28px rgba(0,0,0,0.68), inset 1px 1px 0 rgba(255,255,255,0.12)"
                        : "6px 6px 16px rgba(0,0,0,0.45), inset 1px 1px 0 rgba(255,255,255,0.08)",
                    }}
                  >
                    {/* Physical 3D Right Lock-Stile Thickness Edge (visible when swinging open) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[20%] right-0 bottom-0 w-[12px] origin-right border-y border-[#F3DFAC]/30"
                      style={{
                        transform: "rotateY(90deg) translateZ(6px)",
                        background:
                          "linear-gradient(to bottom, #987526 0%, #D4AF37 35%, #5C4618 75%, #8C6B23 100%)",
                      }}
                    />

                    {/* Carved 3D Inner Arch Panel Bevel */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2.5 rounded-t-[999px] border border-[#F3DFAC]/20 shadow-[inset_0_2px_6px_rgba(255,255,255,0.08),inset_0_-3px_8px_rgba(0,0,0,0.5)]"
                      style={{ transform: "translateZ(2px)" }}
                    />

                    {/* Engraved Chamber Index */}
                    <span
                      className="relative z-10 mb-2 font-mono-tech text-[9px] tracking-[0.26em] text-[#E7CE8A]/90"
                      style={{ transform: "translateZ(6px)" }}
                    >
                      {door.number}
                    </span>

                    {/* Raised 3D Brushed 24K Champagne Gold Nameplate */}
                    <div
                      className="relative z-10 mx-auto w-[74%] rounded-[2px] border border-[#F5E6B8]/80 bg-gradient-to-b from-[#F7E9C2] via-[#D4AF37] to-[#987526] px-2 py-1.5 text-center shadow-[0_8px_16px_rgba(0,0,0,0.58)]"
                      style={{ transform: "translateZ(14px)" }}
                    >
                      <p className="font-mono-tech text-[9px] font-bold uppercase leading-[1.2] tracking-[0.14em] text-[#141210]">
                        {door.shortTitle}
                      </p>
                    </div>

                    {/* Protruding 3D Sculpted Brass Lever Handle & Escutcheon */}
                    <div
                      className="relative z-10 mt-10 flex w-full flex-col items-end pr-3.5 sm:mt-12"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: "translateZ(14px)",
                      }}
                    >
                      <div
                        className="relative flex items-center"
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        {/* Lever Handle Bar extruded in Z + drop shadow */}
                        <span
                          className="h-2.5 w-8 origin-right rounded-full bg-gradient-to-r from-[#F7E9C2] via-[#D4AF37] to-[#987526] shadow-[0_6px_12px_rgba(0,0,0,0.72)] transition-transform duration-300"
                          style={{
                            transform: isHovered
                              ? "translateZ(8px) rotate(-14deg)"
                              : "translateZ(6px) rotate(0deg)",
                          }}
                        />
                        {/* Raised Rose Escutcheon Collar */}
                        <span
                          className="ml-0.5 h-5 w-3 rounded-sm border border-[#F5E6B8]/80 bg-gradient-to-b from-[#E7CE8A] to-[#8C6B23] shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
                          style={{ transform: "translateZ(4px)" }}
                        />
                      </div>
                      <span
                        className="mt-3 mr-1 h-3.5 w-2 rounded-full bg-[#141210]/90 ring-1 ring-[#D4AF37]/80 shadow-inner"
                        style={{ transform: "translateZ(4px)" }}
                      />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Continuous Architectural Gallery Baseboard Molding */}
        <div
          aria-hidden="true"
          className="relative z-10 h-5 w-full border-t border-[var(--border-strong)] bg-gradient-to-b from-black/15 via-black/25 to-black/35 dark:from-white/5 dark:via-black/50 dark:to-black/80"
        />

        {/* Mobile Pagination Capsule Dots */}
        <div className="mt-5 flex items-center justify-center gap-2 lg:hidden">
          {DOORS.map((door, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={door.id}
                type="button"
                aria-label={`Select Door ${door.number}`}
                onClick={() => onChangeActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? "w-7 bg-[var(--accent-primary)]"
                    : "w-2 bg-[var(--border-strong)]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
