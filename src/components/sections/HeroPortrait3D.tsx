"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface HeroPortrait3DProps {
  onOpenAbilityCard: () => void;
}

export function HeroPortrait3D({ onOpenAbilityCard }: HeroPortrait3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [sheen, setSheen] = useState({ x: 50, y: 38, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const outerRect = containerRef.current?.getBoundingClientRect();
    if (!outerRect) return;

    const nx = (e.clientX - outerRect.left) / outerRect.width;
    const ny = (e.clientY - outerRect.top) / outerRect.height;

    if (e.pointerType === "mouse") {
      setTilt({
        rx: (0.5 - ny) * 14,
        ry: (nx - 0.5) * 16,
        tx: (nx - 0.5) * 14,
        ty: (ny - 0.5) * 10,
      });
      setSheen({ x: nx * 100, y: ny * 100, active: true });
    }
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });
    setSheen((prev) => ({ ...prev, active: false }));
  };

  const isResting = tilt.rx === 0 && tilt.ry === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.15, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[440px]"
      style={{ perspective: "1200px" }}
    >
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onOpenAbilityCard}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenAbilityCard();
          }
        }}
        aria-label="3D black and white studio portrait of Thanusha M with champagne gold rim lighting — click to open interactive 3D ability card"
        data-cursor="Open Ability Card"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: isResting
            ? "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)"
            : "transform 0.12s ease-out",
        }}
        className="group relative aspect-[3/4] w-full cursor-pointer select-none focus:outline-none"
      >
        {/* Back Spatial Depth Plane: Atmospheric Champagne Rim Glow & Grounded Pedestal Shadow (No Box Frame) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `translate3d(${tilt.tx * -0.55}px, ${tilt.ty * -0.55}px, -42px)`,
            transition: isResting
              ? "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)"
              : "transform 0.12s ease-out",
          }}
        >
          {/* Warm 24K champagne gold architectural halo rings & dual-layer studio backlight */}
          <div
            className="absolute inset-x-[4%] top-[4%] bottom-[12%] rounded-full blur-3xl transition-opacity duration-500"
            style={{
              opacity: sheen.active ? 1 : 0.85,
              background: `radial-gradient(ellipse 68% 64% at ${sheen.x}% ${Math.min(54, sheen.y)}%, rgba(200, 164, 93, 0.42), transparent 72%)`,
            }}
          />
          <div
            className="absolute inset-x-[15%] top-[10%] bottom-[26%] rounded-full blur-2xl transition-opacity duration-500"
            style={{
              opacity: sheen.active ? 0.95 : 0.72,
              background: `radial-gradient(circle at ${sheen.x}% ${Math.min(48, sheen.y)}%, rgba(228, 202, 146, 0.36), transparent 65%)`,
            }}
          />
          {/* Subtle concentric gold astrolabe rings behind portrait (frameless radial motif) */}
          <div
            className="absolute top-[7%] left-1/2 h-[76%] w-[94%] -translate-x-1/2 rounded-full border border-[#C8A45D]/28"
          />
          <div
            className="absolute top-[13%] left-1/2 h-[64%] w-[78%] -translate-x-1/2 rounded-full border border-dashed border-[#E4CA92]/22"
          />
          {/* Subtle grounded elliptical floor shadow */}
          <div
            className="absolute right-[14%] bottom-0 left-[14%] h-7 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.62) 0%, transparent 72%)",
            }}
          />
        </div>

        {/* Middle 3D Hero Subject Plane (Elevated Forward in Z, Crisp Silver-Gelatin B&W Cutout + Bottom Hem Fade) */}
        <div
          className="relative h-full w-full"
          style={{
            transform: `translate3d(${tilt.tx}px, ${tilt.ty}px, 34px)`,
            transition: isResting
              ? "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)"
              : "transform 0.12s ease-out",
            filter:
              "drop-shadow(0 12px 14px rgba(0, 0, 0, 0.36)) drop-shadow(0 0 14px rgba(228, 202, 146, 0.22))",
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.85) 8%, #000000 18%)",
            maskImage:
              "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.85) 8%, #000000 18%)",
          }}
        >
          <Image
            src={PROFILE.portrait.heroImage}
            alt={PROFILE.portrait.alt}
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 92vw, 440px"
            style={{ filter: PROFILE.portrait.filterCss }}
            className="object-contain object-bottom"
          />
        </div>

        {/* Front Floating Plane: "My ability card" Pill */}
        <div
          className="pointer-events-none absolute bottom-[10%] left-[6%] z-10"
          style={{
            transform: `translate3d(${tilt.tx * 1.25}px, ${tilt.ty * 1.25}px, 74px)`,
            transition: isResting
              ? "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)"
              : "transform 0.12s ease-out",
          }}
        >
          <span className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E4CA92]/65 bg-[#141210]/90 px-4 text-[13px] font-semibold text-[#F5ECD8] shadow-[0_14px_30px_-10px_rgba(200,164,93,0.45)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[3px] group-hover:border-[#E4CA92] group-hover:bg-[#1E1B18]">
            <span className="h-2 w-2 rounded-full bg-[#E4CA92] shadow-[0_0_8px_rgba(228,202,146,0.9)]" />
            <span>My ability card</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
