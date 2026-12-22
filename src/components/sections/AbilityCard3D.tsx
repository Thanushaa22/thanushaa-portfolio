"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { RotateCw, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BrandMonogram } from "@/components/ui/BrandMonogram";

interface AbilityCard3DProps {
  compact?: boolean;
}

const REST_ROT = { x: 7, y: -14 };

const EMBERS = [
  { top: "14%", left: "18%", size: 3, delay: "0s" },
  { top: "28%", left: "84%", size: 2.5, delay: "0.7s" },
  { top: "68%", left: "14%", size: 2, delay: "1.4s" },
  { top: "76%", left: "82%", size: 3, delay: "0.4s" },
  { top: "46%", left: "10%", size: 2, delay: "1.1s" },
];

export function AbilityCard3D({ compact = false }: AbilityCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [rot, setRot] = useState(REST_ROT);
  const [glare, setGlare] = useState({ x: 38, y: 32, opacity: 0.36 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    baseX: REST_ROT.x,
    baseY: REST_ROT.y,
    moved: false,
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rot.x,
      baseY: rot.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 100;
    const ny = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x: nx, y: ny, opacity: 0.78 });

    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragRef.current.moved = true;
      }
      setRot({
        x: Math.max(-36, Math.min(36, dragRef.current.baseX - dy * 0.3)),
        y: dragRef.current.baseY + dx * 0.48,
      });
    } else if (e.pointerType === "mouse") {
      setRot({
        x: (50 - ny) * 0.34,
        y: (nx - 50) * 0.44,
      });
    }
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    const wasClick = !dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);
    if (wasClick) {
      setFlipped((f) => !f);
    }
  };

  const handlePointerLeave = () => {
    dragRef.current.active = false;
    setIsDragging(false);
    setRot(REST_ROT);
    setGlare({ x: 38, y: 32, opacity: 0.36 });
  };

  const totalY = rot.y + (flipped ? 180 : 0);

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className={`relative select-none ${
          compact
            ? "h-[440px] w-[304px] sm:h-[470px] sm:w-[328px]"
            : "h-[480px] w-[324px] sm:h-[520px] sm:w-[360px]"
        }`}
        style={{ perspective: "1350px" }}
      >
        {/* 3D Floating Card Assembly */}
        <div
          ref={cardRef}
          role="button"
          tabIndex={0}
          aria-label={`Thanusha M 3D ability card — currently showing ${flipped ? "back side with competencies" : "front identity side"}. Click or press Enter to flip, drag to rotate.`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerLeave}
          onPointerLeave={handlePointerLeave}
          onDoubleClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          data-cursor={flipped ? "Click: Front" : "Drag / Click: Flip"}
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rot.x}deg) rotateY(${totalY}deg)`,
            transition: isDragging
              ? "none"
              : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative h-full w-full cursor-grab active:cursor-grabbing focus:outline-none"
        >
          {/* Floating Grounded Floor Shadow & Warm Rim Aura Below Card Slab */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 -bottom-9 h-10 rounded-full blur-xl"
            style={{
              transform: "translateZ(-42px) rotateX(78deg)",
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.72) 0%, rgba(200,164,93,0.18) 55%, transparent 80%)",
            }}
          />

          {/* Laminated 24K Champagne Gold Core Mid-Slices (ensures solid chamfer thickness at any angle) */}
          {[-4, -2, 0, 2, 4].map((z) => (
            <div
              key={z}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[26px] border border-[#C8A45D]/45 bg-[#1D1914]"
              style={{ transform: `translateZ(${z}px)` }}
            />
          ))}

          {/* Physical 12px Extruded Gold Side Walls */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[24px] bottom-[24px] -left-[6px] w-[12px]"
            style={{
              transform: "rotateY(-90deg)",
              background:
                "linear-gradient(to bottom, #987526 0%, #F5E6B8 30%, #C8A45D 65%, #7A5A1E 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[24px] bottom-[24px] -right-[6px] w-[12px]"
            style={{
              transform: "rotateY(90deg)",
              background:
                "linear-gradient(to bottom, #987526 0%, #F5E6B8 30%, #C8A45D 65%, #7A5A1E 100%)",
            }}
          />

          {/* FRONT FACE (+6px Z) — Multi-Plane Sculpted Collector Edition */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
              transform: "translateZ(6px)",
            }}
            className="absolute inset-0 flex flex-col justify-between rounded-[26px] border border-[#D4AF37]/60 bg-gradient-to-b from-[#25201B] via-[#1A1714] to-[#100E0C] p-6 text-[#EDE6D8] shadow-[0_32px_74px_-18px_rgba(0,0,0,0.82)]"
          >
            {/* Clipped Foil & Glare Canvas Layer (stays flat inside rounded corners without breaking outer 3D children) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[25px]"
            >
              <div
                className="holo-foil pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: glare.opacity,
                  backgroundPosition: `${glare.x}% ${glare.y}%`,
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle 220px at ${glare.x}% ${glare.y}%, rgba(243,223,172,0.28), transparent 70%)`,
                }}
              />
              {EMBERS.map((e, i) => (
                <span
                  key={i}
                  className="pointer-events-none absolute animate-pulse rounded-full bg-[#E4CA92]/80"
                  style={{
                    top: e.top,
                    left: e.left,
                    width: e.size,
                    height: e.size,
                    animationDelay: e.delay,
                  }}
                />
              ))}
            </div>

            {/* Ornate Double Champagne Gold Borders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C8A45D]/45"
              style={{ transform: "translateZ(4px)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-[15px] border border-[#EDE6D8]/14"
              style={{ transform: "translateZ(6px)" }}
            />

            {/* Header Row (Floating Z = +14px) */}
            <div
              className="relative z-10 flex items-center justify-between px-1 pt-1"
              style={{ transform: "translateZ(14px)" }}
            >
              <div className="flex items-center gap-2.5">
                <BrandMonogram size={28} className="text-[#EDE6D8]" />
                <div>
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#C8A45D]">
                    COLLECTOR // 01
                  </p>
                  <p className="font-mono-tech text-[10px] text-[#938A7B]">
                    {PROFILE.abilityCard.front.location}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#C8A45D]/45 bg-black/45 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#EDE6D8] shadow-md">
                {PROFILE.abilityCard.front.subtitle}
              </span>
            </div>

            {/* Raised 3D Collector Portrait Medallion + Identity (Z = +26px) */}
            <div
              className="relative z-10 my-auto flex flex-col items-center text-center"
              style={{
                transformStyle: "preserve-3d",
                transform: "translateZ(26px)",
              }}
            >
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-full blur-xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(228,202,146,0.36) 0%, rgba(200,164,93,0.14) 55%, transparent 75%)",
                  }}
                />
                <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-[#E4CA92]/90 bg-[#100E0C] shadow-[0_20px_38px_rgba(0,0,0,0.75),0_0_38px_rgba(200,164,93,0.45)]">
                  <Image
                    src={PROFILE.portrait.cardImage}
                    alt={PROFILE.portrait.cardAlt}
                    fill
                    unoptimized
                    sizes="160px"
                    style={{ filter: PROFILE.portrait.filterCss }}
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#F5E6B8]/45"
                  />
                </div>
              </div>

              <h3
                className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#EDE6D8] drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]"
                style={{ transform: "translateZ(6px)" }}
              >
                {PROFILE.abilityCard.front.name}
              </h3>
              <p
                className="mt-1 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#D4AF37]"
                style={{ transform: "translateZ(4px)" }}
              >
                {PROFILE.abilityCard.front.title}
              </p>
            </div>

            {/* Footer (Z = +14px) */}
            <div
              className="relative z-10 flex items-center justify-between border-t border-[#C8A45D]/30 px-1 pt-3"
              style={{ transform: "translateZ(14px)" }}
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                <span className="font-mono-tech text-[10px] text-[#EDE6D8]">
                  {PROFILE.abilityCard.front.availability}
                </span>
              </div>
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            </div>
          </div>

          {/* BACK FACE (-6px Z, rotated 180deg) — Multi-Plane Engineering Matrix */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
              transform: "translateZ(-6px) rotateY(180deg)",
            }}
            className="absolute inset-0 flex flex-col justify-between rounded-[26px] border border-[#D4AF37]/60 bg-[#141210] p-6 text-[#EDE6D8] shadow-[0_32px_74px_-18px_rgba(0,0,0,0.84)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[25px]"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle 220px at ${glare.x}% ${glare.y}%, rgba(200,164,93,0.24), transparent 70%)`,
                }}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C8A45D]/40"
              style={{ transform: "translateZ(4px)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-[15px] border border-[#EDE6D8]/12"
              style={{ transform: "translateZ(6px)" }}
            />

            {/* Back Header (Z = +16px) */}
            <div
              className="relative z-10 flex items-center justify-between border-b border-[#C8A45D]/25 px-1 pb-3"
              style={{ transform: "translateZ(16px)" }}
            >
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C8A45D]">
                  DEMONSTRATED CAPABILITIES
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-[#EDE6D8]">
                  Engineering Matrix
                </p>
              </div>
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A45D]/50 bg-[#1E1B18] shadow-md"
                style={{ transform: "translateZ(8px)" }}
              >
                <BrandMonogram size={22} className="text-[#EDE6D8]" />
              </div>
            </div>

            {/* Raised Categorized Competencies (Z = +20px) */}
            <div
              className="relative z-10 my-auto space-y-4 px-1 py-2"
              style={{ transform: "translateZ(20px)" }}
            >
              {PROFILE.abilityCard.backCategories.map((group) => (
                <div key={group.category}>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#938A7B]">
                    {group.category}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#C8A45D]/35 bg-[#1E1B18] px-2.5 py-1 font-mono-tech text-[11px] text-[#EDE6D8] shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Back Footer (Z = +14px) */}
            <div
              className="relative z-10 flex items-center justify-between border-t border-[#C8A45D]/25 px-1 pt-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#938A7B]"
              style={{ transform: "translateZ(14px)" }}
            >
              <span>VERIFIED BY 11 CASE STUDIES</span>
              <span className="text-[#D4AF37]">CLICK TO FLIP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>{flipped ? "Show Front" : "Flip Card"}</span>
        </button>
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Hover to tilt · Drag to rotate · Click or double-click to flip
        </span>
      </div>
    </div>
  );
}
