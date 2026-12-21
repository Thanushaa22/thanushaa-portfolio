"use client";

import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { DOORS, type DoorSpec } from "@/data/doors";
import { DoorMotifOverlay } from "./DoorMotifOverlay";

interface CorridorFallbackCSSProps {
  activeIndex: number;
  hoveredSlug: string | null;
  openingSlug: string | null;
  onHoverDoor: (slug: string | null) => void;
  onSelectDoor: (door: DoorSpec, index: number) => void;
  onChangeActiveIndex: (index: number) => void;
}

export function CorridorFallbackCSS({
  activeIndex,
  hoveredSlug,
  openingSlug,
  onHoverDoor,
  onSelectDoor,
  onChangeActiveIndex,
}: CorridorFallbackCSSProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / DOORS.length;
    if (cardWidth > 0) {
      const idx = Math.round(el.scrollLeft / cardWidth);
      if (idx !== activeIndex && idx >= 0 && idx < DOORS.length) {
        onChangeActiveIndex(idx);
      }
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141210] py-6">
      {/* Subtle architectural ceiling spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.18), transparent 70%)",
        }}
      />

      <div
        ref={railRef}
        onScroll={handleScroll}
        className="no-scrollbar flex h-full snap-x snap-mandatory items-center gap-6 overflow-x-auto px-6 sm:px-10 lg:justify-center lg:gap-5 lg:px-8"
      >
        {DOORS.map((door, idx) => {
          const isHovered = hoveredSlug === door.slug;
          const isActive = activeIndex === idx;
          const isOpening = openingSlug === door.slug;

          return (
            <div
              key={door.id}
              className="group relative flex h-[390px] w-[240px] shrink-0 snap-center flex-col items-center justify-end sm:h-[420px] sm:w-[220px] lg:w-[190px] xl:w-[208px]"
              style={{ perspective: "1100px" }}
            >
              {/* Door Architectural Frame */}
              <button
                type="button"
                onMouseEnter={() => onHoverDoor(door.slug)}
                onMouseLeave={() => onHoverDoor(null)}
                onFocus={() => {
                  onHoverDoor(door.slug);
                  onChangeActiveIndex(idx);
                }}
                onClick={() => onSelectDoor(door, idx)}
                data-cursor={`Enter Door ${door.number}`}
                aria-label={`Door ${door.number} — ${door.title}. Click to enter`}
                className="relative h-full w-full rounded-t-2xl border-x-[6px] border-t-[6px] bg-[#060606] p-0 text-left shadow-2xl transition-all duration-500 focus:outline-none"
                style={{
                  borderColor: door.frameColor,
                  boxShadow:
                    isHovered || isActive
                      ? `0 22px 48px -12px ${door.accentColor}30`
                      : "0 18px 36px -16px rgba(0,0,0,0.8)",
                }}
              >
                {/* Threshold light behind door */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-t-xl transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${door.accentColor}55, #050505 80%)`,
                    opacity: isOpening ? 1 : isHovered ? 0.6 : 0.15,
                  }}
                />

                {/* Hinged Door Leaf */}
                <div
                  className="relative z-10 flex h-full w-full flex-col justify-between overflow-hidden rounded-t-xl border border-white/10 p-4 transition-transform duration-500"
                  style={{
                    backgroundColor: door.doorSurfaceColor,
                    transformOrigin: "left center",
                    transform: isOpening
                      ? "rotateY(-78deg) scale(1.04)"
                      : isHovered
                        ? "rotateY(-16deg)"
                        : isActive
                          ? "rotateY(-4deg)"
                          : "rotateY(0deg)",
                  }}
                >
                  {/* Motif */}
                  <div className="pointer-events-none absolute inset-0 opacity-85">
                    <DoorMotifOverlay
                      motif={door.motif}
                      accentColor={door.accentColor}
                      active={isHovered || isActive}
                    />
                  </div>

                  {/* Brass/Lime Nameplate */}
                  <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-2">
                    <span
                      className="font-mono-tech text-[10px] font-semibold tracking-[0.2em]"
                      style={{ color: door.accentColor }}
                    >
                      DOOR {door.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  </div>

                  {/* Lever Handle */}
                  <div className="relative z-10 my-auto flex justify-end pr-1">
                    <div className="flex items-center">
                      <span
                        className="h-1.5 w-7 rounded-full transition-transform duration-300"
                        style={{
                          backgroundColor: isHovered ? door.accentColor : "#E8E4DF",
                          transform: isHovered ? "rotate(-14deg)" : "rotate(0deg)",
                        }}
                      />
                      <span className="ml-0.5 h-3 w-3 rounded-full border border-white/30 bg-[#111111]" />
                    </div>
                  </div>

                  {/* Door Title Footer */}
                  <div className="relative z-10 border-t border-white/10 pt-3">
                    <p className="font-display text-sm font-semibold leading-tight text-white">
                      {door.title}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#A8A49E] group-hover:text-white">
                      Enter <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
