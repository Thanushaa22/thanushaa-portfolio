"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/profile";

interface HeroPortrait3DProps {
  onOpenAbilityCard: () => void;
}

export function HeroPortrait3D({ onOpenAbilityCard }: HeroPortrait3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // GPU-driven spring motion values (zero React re-renders on pointer move)
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawTx = useMotionValue(0);
  const rawTy = useMotionValue(0);
  const rawSheenX = useMotionValue(50);
  const rawSheenY = useMotionValue(38);
  const rawHover = useMotionValue(0);

  const springCfg = { stiffness: 170, damping: 20, mass: 0.75 };
  const rx = useSpring(rawRx, springCfg);
  const ry = useSpring(rawRy, springCfg);
  const tx = useSpring(rawTx, springCfg);
  const ty = useSpring(rawTy, springCfg);
  const sheenX = useSpring(rawSheenX, springCfg);
  const sheenY = useSpring(rawSheenY, springCfg);
  const hoverSpring = useSpring(rawHover, { stiffness: 200, damping: 26 });

  const backTx = useTransform(tx, (v) => v * -0.65);
  const backTy = useTransform(ty, (v) => v * -0.65);
  const pillTx = useTransform(tx, (v) => v * 1.35);
  const pillTy = useTransform(ty, (v) => v * 1.35);

  const outerGlowBg = useMotionTemplate`radial-gradient(ellipse 68% 64% at ${sheenX}% ${sheenY}%, rgba(200, 164, 93, 0.44), transparent 72%)`;
  const innerGlowBg = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(228, 202, 146, 0.38), transparent 64%)`;
  const backGlowOpacity = useTransform(hoverSpring, [0, 1], [0.82, 1]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const outerRect = containerRef.current?.getBoundingClientRect();
    if (!outerRect || e.pointerType !== "mouse" || prefersReduced) return;

    const nx = Math.min(1, Math.max(0, (e.clientX - outerRect.left) / outerRect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - outerRect.top) / outerRect.height));

    rawRx.set((0.5 - ny) * 16);
    rawRy.set((nx - 0.5) * 18);
    rawTx.set((nx - 0.5) * 16);
    rawTy.set((ny - 0.5) * 12);
    rawSheenX.set(nx * 100);
    rawSheenY.set(Math.min(62, ny * 100));
    rawHover.set(1);
  };

  const handlePointerLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawTx.set(0);
    rawTy.set(0);
    rawSheenX.set(50);
    rawSheenY.set(38);
    rawHover.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[440px]"
      style={{ perspective: "1300px" }}
    >
      <motion.div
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
        aria-label="Animated 3D studio portrait of Thanusha M with champagne gold orbital light — click to open interactive 3D ability card"
        data-cursor="Open Ability Card"
        style={{
          transformStyle: "preserve-3d",
          rotateX: rx,
          rotateY: ry,
        }}
        className="group relative aspect-[3/4] w-full cursor-pointer select-none focus:outline-none"
      >
        {/* LAYER 1 (Z = -48px): Grounded Studio Halo & Synced Floor Shadow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            x: backTx,
            y: backTy,
            z: -48,
          }}
        >
          {/* Breathing Dual-Layer Champagne Gold Backlight */}
          <motion.div
            animate={prefersReduced ? undefined : { scale: [1, 1.05, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-[4%] top-[4%] bottom-[12%] rounded-full blur-3xl"
            style={{
              opacity: backGlowOpacity,
              background: outerGlowBg,
            }}
          />
          <motion.div
            animate={prefersReduced ? undefined : { scale: [1.03, 0.96, 1.03] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-[15%] top-[10%] bottom-[26%] rounded-full blur-2xl"
            style={{
              opacity: backGlowOpacity,
              background: innerGlowBg,
            }}
          />

          {/* Dynamic Elliptical Pedestal Shadow Synced with 3D Levitation */}
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { scale: [1, 0.86, 1], opacity: [0.64, 0.42, 0.64] }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[14%] bottom-0 left-[14%] h-7 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.68) 0%, transparent 72%)",
            }}
          />
        </motion.div>

        {/* LAYER 2 (Z = +36px): Continuous Living 3D Subject Animation + Additive Pointer Parallax */}
        <motion.div
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            x: tx,
            y: ty,
            z: 36,
          }}
        >
          <motion.div
            className="relative h-full w-full"
            animate={
              prefersReduced
                ? undefined
                : {
                    y: [0, -10, 0],
                    rotateY: [-4.5, 4.5, -4.5],
                    rotateX: [2, -1.8, 2],
                    scale: [1, 1.016, 1],
                  }
            }
            transition={{
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              rotateY: { duration: 7.2, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 6.1, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              transformStyle: "preserve-3d",
              filter:
                "drop-shadow(0 14px 16px rgba(0, 0, 0, 0.38)) drop-shadow(0 0 14px rgba(228, 202, 146, 0.22))",
              WebkitMaskImage:
                "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.86) 8%, #000000 18%)",
              maskImage:
                "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.86) 8%, #000000 18%)",
            }}
          >
            {/* Unified filter container so sculpted 3D skin, blinking eyelids & eye catchlights share exact champagne tone */}
            <div
              className="relative h-full w-full"
              style={{ filter: PROFILE.portrait.filterCss }}
            >
              <Image
                src={PROFILE.portrait.heroImage}
                alt={PROFILE.portrait.alt}
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 92vw, 440px"
                className="object-contain object-bottom"
              />

              {/* Natural Human-Rhythm Eye Blink Eyelids (aligned symmetrically to straight 3:4 portrait eyes) */}
              {!prefersReduced && (
                <>
                  {[
                    { left: "39.8%", width: "9.4%" },
                    { left: "55.0%", width: "9.4%" },
                  ].map((eye, idx) => (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      animate={{
                        scaleY: [0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0],
                        opacity: [0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0],
                      }}
                      transition={{
                        duration: 9.2,
                        repeat: Infinity,
                        times: [0, 0.28, 0.295, 0.312, 0.32, 0.72, 0.735, 0.752, 0.768, 0.785, 1],
                        ease: "easeInOut",
                      }}
                      style={{
                        left: eye.left,
                        top: "32.8%",
                        width: eye.width,
                        height: "4.2%",
                        transformOrigin: "top center",
                        borderRadius: "46% 46% 42% 42% / 35% 35% 65% 65%",
                        background:
                          "linear-gradient(180deg, rgb(146,146,146) 0%, rgb(118,118,118) 68%, rgb(34,34,34) 100%)",
                        borderBottom: "2px solid rgb(22,22,22)",
                      }}
                      className="pointer-events-none absolute block"
                    />
                  ))}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* LAYER 3 (Z = +88px): Foreground Floating 3D "My ability card" Pill */}
        <motion.div
          className="pointer-events-none absolute bottom-[10%] left-[6%] z-10"
          style={{
            x: pillTx,
            y: pillTy,
            z: 88,
          }}
        >
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.4, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E4CA92]/65 bg-[#141210]/90 px-4 text-[13px] font-semibold text-[#F5ECD8] shadow-[0_14px_30px_-10px_rgba(200,164,93,0.45)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[3px] group-hover:border-[#E4CA92] group-hover:bg-[#1E1B18]"
          >
            <span className="h-2 w-2 rounded-full bg-[#E4CA92] shadow-[0_0_8px_rgba(228,202,146,0.9)]" />
            <span>My ability card</span>
          </motion.span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
