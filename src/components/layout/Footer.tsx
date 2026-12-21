"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { DOORS } from "@/data/doors";
import { BrandMonogram } from "@/components/ui/BrandMonogram";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToPageTop } from "@/components/providers/SmoothScrollProvider";

interface FooterSlab3DProps {
  children: React.ReactNode;
  className?: string;
  restRot?: { rx: number; ry: number };
  tiltRange?: { rx: number; ry: number };
  perspective?: number;
  plinthOffset?: { x: number; y: number; z: number };
}

/** Shared interactive 3D Quiet Luxury pedestal slab with champagne specular glare & extruded under-plinth. */
function FooterSlab3D({
  children,
  className = "",
  restRot = { rx: 2, ry: -2 },
  tiltRange = { rx: 6, ry: 8 },
  perspective = 1200,
  plinthOffset = { x: 6, y: 8, z: -12 },
}: FooterSlab3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState(restRot);
  const [glare, setGlare] = useState({ x: 38, y: 24 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setGlare({ x: px * 100, y: py * 100 });
    setRot({
      rx: (0.5 - py) * tiltRange.rx,
      ry: (px - 0.5) * tiltRange.ry,
    });
  };

  return (
    <div
      ref={wrapRef}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovered(false);
        setRot(restRot);
        setGlare({ x: 38, y: 24 });
      }}
      style={{ perspective: `${perspective}px` }}
      className="relative h-full"
    >
      <div
        style={{
          transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: hovered
            ? "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative h-full"
      >
        {/* Grounded Architectural Floor Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[26px] bg-black/65 blur-2xl"
          style={{
            transform: `translateZ(${plinthOffset.z - 14}px) translateY(${plinthOffset.y + 10}px) scale(0.96)`,
          }}
        />

        {/* Extruded Bronze Under-Plinth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] border border-[#C8A45D]/30 bg-[#070605]"
          style={{
            transform: `translateZ(${plinthOffset.z}px) translateX(${plinthOffset.x}px) translateY(${plinthOffset.y}px)`,
          }}
        />

        {/* Main 3D Card Face */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className={`relative rounded-[24px] border border-[#C8A45D]/28 bg-gradient-to-br from-[#1C1814] via-[#141210] to-[#0D0B09] shadow-[0_28px_64px_-22px_rgba(0,0,0,0.85)] ${className}`}
        >
          {/* Specular Champagne Glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0.42,
              background: `radial-gradient(520px circle at ${glare.x}% ${glare.y}%, rgba(200, 164, 93, 0.16), transparent 55%)`,
            }}
          />

          {/* Top Chamfer Gold Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A45D]/65 to-transparent"
          />

          {children}
        </div>
      </div>
    </div>
  );
}

export function Footer({ onOpenContact }: { onOpenContact: () => void }) {
  const [kolkataTime, setKolkataTime] = useState("--:-- IST");

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setKolkataTime(`${formatted} IST`);
      } catch {
        setKolkataTime("IST");
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative z-10 -mt-8 overflow-x-clip rounded-t-[2rem] border-t border-[#C8A45D]/25 bg-[#100E0C] px-4 pt-16 pb-10 text-[#EDE6D8] sm:px-8 lg:px-12 lg:pt-24">
      <div className="mx-auto max-w-[1380px]">
        {/* Oversized Editorial Monument Stage in Interactive 3D */}
        <div className="pb-14">
          <FooterSlab3D
            restRot={{ rx: 2.2, ry: -2.4 }}
            tiltRange={{ rx: 5, ry: 7 }}
            perspective={1400}
            plinthOffset={{ x: 7, y: 10, z: -14 }}
            className="p-6 sm:p-10 lg:p-14"
          >
            {/* Floating Availability Crest (Z = +18px) */}
            <div
              style={{ transform: "translateZ(18px)" }}
              className="relative inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#C8A45D]/40 bg-[#1E1B18]/95 px-4 py-2 shadow-[0_12px_28px_-12px_rgba(200,164,93,0.45)]"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A45D] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8A45D] shadow-[0_0_10px_rgba(200,164,93,0.85)]" />
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#EDE6D8]">
                {PROFILE.availabilityText}
              </span>
            </div>

            {/* Z-Elevated Editorial Display Heading (Z = +26px) */}
            <h2
              style={{ transform: "translateZ(26px)" }}
              className="relative mt-7 max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[#EDE6D8] drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-7xl"
            >
              <span className="block text-[#938A7B]">Need something built?</span>
              <span className="block">
                Let&apos;s build{" "}
                <span className="text-luxury-gold">something extraordinary.</span>
              </span>
            </h2>

            {/* Elevated 3D Magnetic CTA Bar (Z = +20px) */}
            <div
              style={{ transform: "translateZ(20px)" }}
              className="relative mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                cursorText="Direct Email"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A45D] px-6 py-3.5 text-sm font-semibold text-[#141210] shadow-[0_14px_26px_-10px_rgba(200,164,93,0.5)] transition-colors hover:bg-[#E4CA92]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenContact}
                cursorText="Open Wizard"
                className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/45 bg-[#191613] px-6 py-3.5 text-sm font-semibold text-[#EDE6D8] shadow-[0_14px_26px_-14px_rgba(0,0,0,0.8)] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download="Thanusha_M_Resume.pdf"
                cursorText="Resume PDF"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1E1B18] px-5 py-3.5 text-sm font-medium text-[#EDE6D8] transition-colors hover:border-[#C8A45D]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            </div>
          </FooterSlab3D>
        </div>

        {/* 4-Column 3D Architectural Sitemap Plaques & Live Status */}
        <div className="grid gap-6 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <FooterSlab3D
            restRot={{ rx: 2, ry: 2.5 }}
            tiltRange={{ rx: 8, ry: 10 }}
            perspective={1050}
            plinthOffset={{ x: -4, y: 6, z: -9 }}
            className="h-full p-6"
          >
            <div style={{ transform: "translateZ(12px)" }} className="relative">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                THE CORRIDOR
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CEC5B4]">
                {DOORS.map((d) => (
                  <li key={d.id}>
                    <Link
                      href={`/doors/${d.slug}`}
                      className="transition-colors hover:text-[#C8A45D]"
                    >
                      {d.number} · {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FooterSlab3D>

          <FooterSlab3D
            restRot={{ rx: 2, ry: 1 }}
            tiltRange={{ rx: 8, ry: 10 }}
            perspective={1050}
            plinthOffset={{ x: -2, y: 6, z: -9 }}
            className="h-full p-6"
          >
            <div style={{ transform: "translateZ(12px)" }} className="relative">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                NAVIGATE
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CEC5B4]">
                <li>
                  <Link href="/#home" className="hover:text-[#C8A45D]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#corridor" className="hover:text-[#C8A45D]">
                    Explore Work
                  </Link>
                </li>
                <li>
                  <Link href="/#story" className="hover:text-[#C8A45D]">
                    My Story
                  </Link>
                </li>
                <li>
                  <Link href="/#tech-lab" className="hover:text-[#C8A45D]">
                    Technology Lab
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-[#C8A45D]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </FooterSlab3D>

          <FooterSlab3D
            restRot={{ rx: 2, ry: -1 }}
            tiltRange={{ rx: 8, ry: 10 }}
            perspective={1050}
            plinthOffset={{ x: 2, y: 6, z: -9 }}
            className="h-full p-6"
          >
            <div style={{ transform: "translateZ(12px)" }} className="relative">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                CONNECT
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CEC5B4]">
                {PROFILE.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.external ? "_blank" : undefined}
                      rel={s.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 hover:text-[#C8A45D]"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FooterSlab3D>

          <FooterSlab3D
            restRot={{ rx: 2, ry: -2.5 }}
            tiltRange={{ rx: 8, ry: 10 }}
            perspective={1050}
            plinthOffset={{ x: 4, y: 6, z: -9 }}
            className="h-full p-6"
          >
            <div style={{ transform: "translateZ(12px)" }} className="relative">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                LOCAL TELEMETRY
              </p>
              <div className="mt-4 space-y-2 font-mono-tech text-xs text-[#CEC5B4] tabular-nums">
                <p>Timezone: Asia/Kolkata</p>
                <p className="text-[#EDE6D8]">Local Time: {kolkataTime}</p>
                <p>Base: {PROFILE.location}</p>
                <div className="flex items-center gap-2 pt-1 text-[#C8A45D]">
                  <span className="h-2 w-2 rounded-full bg-[#C8A45D] shadow-[0_0_8px_rgba(200,164,93,0.75)]" />
                  <span>Status: Open to Opportunities</span>
                </div>
              </div>
            </div>
          </FooterSlab3D>
        </div>

        {/* Bottom Copyright + 3D Beveled TM Monogram Medallion */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 sm:flex-row sm:pr-20">
          <div className="flex items-center gap-4" style={{ perspective: "600px" }}>
            <div
              style={{ transformStyle: "preserve-3d" }}
              className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C8A45D]/40 bg-[#1E1B18] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:[transform:rotateX(12deg)_rotateY(-16deg)_scale(1.06)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl border border-[#C8A45D]/20 bg-[#080706]"
                style={{ transform: "translateZ(-5px) translateY(3px)" }}
              />
              <BrandMonogram
                size={32}
                className="relative text-[#EDE6D8]"
                animated
              />
            </div>
            <p className="text-xs text-[#CEC5B4]">
              © {PROFILE.fullName}.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToPageTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/35 bg-[#191613] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#EDE6D8] shadow-[0_10px_22px_-12px_rgba(0,0,0,0.8)] transition-all hover:-translate-y-0.5 hover:border-[#C8A45D] hover:text-[#C8A45D]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
