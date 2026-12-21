"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Link2 } from "lucide-react";
import { motion } from "framer-motion";
import { TECH_CATEGORIES, TECH_NODES, type TechNode } from "@/data/skills";
import { PROJECTS } from "@/data/projects";

export function TechLaboratory() {
  const [selectedCategory, setSelectedCategory] = useState<
    TechNode["category"] | "All"
  >("All");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("python");

  // 3D pointer-tilt state for Left Matrix Console & Right Dossier Slab
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [leftHover, setLeftHover] = useState(false);
  const [leftTilt, setLeftTilt] = useState({ rx: 3, ry: 4 });
  const [leftSheen, setLeftSheen] = useState({ x: 35, y: 30 });

  const [rightHover, setRightHover] = useState(false);
  const [rightTilt, setRightTilt] = useState({ rx: 3, ry: -5 });
  const [rightSheen, setRightSheen] = useState({ x: 60, y: 25 });

  const visibleNodes = useMemo(() => {
    if (selectedCategory === "All") return TECH_NODES;
    return TECH_NODES.filter((n) => n.category === selectedCategory);
  }, [selectedCategory]);

  const activeNode =
    TECH_NODES.find((n) => n.id === selectedNodeId) ?? TECH_NODES[0];

  const matchedProjects = useMemo(
    () => PROJECTS.filter((p) => activeNode.projectSlugs.includes(p.slug)),
    [activeNode]
  );

  const connectedNodes = useMemo(
    () =>
      TECH_NODES.filter(
        (n) =>
          activeNode.connectedTo.includes(n.id) ||
          n.connectedTo.includes(activeNode.id)
      ),
    [activeNode]
  );

  const handlePanelMove = (
    e: React.PointerEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>,
    setTilt: React.Dispatch<React.SetStateAction<{ rx: number; ry: number }>>,
    setSheen: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    if (e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 9,
      ry: (nx - 0.5) * 11,
    });
    setSheen({ x: nx * 100, y: ny * 100 });
  };

  return (
    <section
      id="tech-lab"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
              05 // TECHNOLOGY LABORATORY
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl">
              An interconnected{" "}
              <span className="text-luxury-gold">engineering universe.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">
              Select any technology node to orbit its stack connections in 3D
              and inspect the exact systems engineered with it.
            </p>
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {TECH_NODES.length} NODES · {TECH_CATEGORIES.length} DOMAINS
          </span>
        </div>

        {/* Domain Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter technologies by domain"
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`shrink-0 rounded-full border px-4 py-2 font-mono-tech text-xs transition-colors ${
              selectedCategory === "All"
                ? "border-[#141210] bg-[#141210] text-[#EDE6D8] dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#141210]"
                : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Domains
          </button>
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => {
                setSelectedCategory(cat);
                const firstInCat = TECH_NODES.find((n) => n.category === cat);
                if (firstInCat) setSelectedNodeId(firstInCat.id);
              }}
              className={`shrink-0 rounded-full border px-4 py-2 font-mono-tech text-xs transition-colors ${
                selectedCategory === cat
                  ? "border-[#141210] bg-[#141210] text-[#EDE6D8] dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#141210]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3D Interactive Node Universe + 3D Project Inspector Slab */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT: 3D Tilted Lab Console & Gyroscope Orbital Core */}
          <div
            ref={leftRef}
            onPointerEnter={() => setLeftHover(true)}
            onPointerMove={(e) =>
              handlePanelMove(e, leftRef, setLeftTilt, setLeftSheen)
            }
            onPointerLeave={() => {
              setLeftHover(false);
              setLeftTilt({ rx: 3, ry: 4 });
            }}
            className="relative lg:col-span-7"
            style={{ perspective: "1300px" }}
          >
            <div
              className="relative h-full"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${leftTilt.rx}deg) rotateY(${leftTilt.ry}deg)`,
                transition: leftHover
                  ? "transform 0.14s ease-out"
                  : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Grounded Floor Cast Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 -bottom-5 h-7 rounded-full blur-xl"
                style={{
                  transform: "translateZ(-28px)",
                  background:
                    "radial-gradient(ellipse at center, rgba(0,0,0,0.62) 0%, transparent 75%)",
                }}
              />

              {/* Physical Stacked Under-Plinth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-3 -bottom-2.5 rounded-[26px] border border-[#C8A45D]/25 bg-[#100E0C]/90"
                style={{ transform: "translateZ(-14px)" }}
              />

              {/* Primary 3D Console Deck */}
              <div
                className="relative flex h-full flex-col justify-between rounded-[26px] border border-[#C8A45D]/35 bg-[#100E0C] p-6 text-[#EDE6D8] shadow-[0_30px_64px_-20px_rgba(0,0,0,0.75)] sm:p-8"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Specular Champagne Pointer Glare */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[25px] transition-opacity duration-300"
                  style={{
                    opacity: leftHover ? 0.9 : 0.4,
                    background: `radial-gradient(circle 280px at ${leftSheen.x}% ${leftSheen.y}%, rgba(228,202,146,0.12), transparent 72%)`,
                  }}
                />

                {/* Top Status Header */}
                <div
                  className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3"
                  style={{ transform: "translateZ(12px)" }}
                >
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#CEC5B4]">
                    <Cpu className="h-3.5 w-3.5 text-[#C8A45D]" />
                    3D ORBITAL NODE MATRIX
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#938A7B]">
                    {connectedNodes.length} ACTIVE CONNECTIONS
                  </span>
                </div>

                {/* Live 3D Gyroscope Core & Orbiting Satellites */}
                <div
                  className="relative z-10 mb-6 flex h-[176px] items-center justify-center overflow-hidden rounded-2xl border border-[#C8A45D]/20 bg-gradient-to-b from-[#1A1613] to-[#0D0B0A]"
                  style={{
                    perspective: "850px",
                    transformStyle: "preserve-3d",
                    transform: "translateZ(14px)",
                  }}
                >
                  {/* Soft Nucleus Radial Aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-36 w-36 rounded-full blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(200,164,93,0.34) 0%, transparent 72%)",
                    }}
                  />

                  {/* Spinning 3D Ring 1 (Equatorial Tilt) */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotateZ: 360 }}
                    transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
                    style={{ transform: "rotateX(68deg) rotateY(-14deg)" }}
                    className="pointer-events-none absolute h-36 w-36 rounded-full border border-[#C8A45D]/40 shadow-[0_0_18px_rgba(200,164,93,0.18)]"
                  />

                  {/* Spinning 3D Ring 2 (Counter-Axis Gyro) */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotateZ: -360 }}
                    transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
                    style={{ transform: "rotateX(56deg) rotateY(32deg)" }}
                    className="pointer-events-none absolute h-44 w-44 rounded-full border border-dashed border-[#E4CA92]/28"
                  />

                  {/* Central Extruded 3D Nucleus Badge */}
                  <div
                    className="relative z-20 flex flex-col items-center rounded-2xl border border-[#D4AF37]/75 bg-gradient-to-b from-[#2A231B] to-[#141210] px-5 py-2.5 text-center shadow-[0_14px_30px_rgba(0,0,0,0.75),0_0_24px_rgba(200,164,93,0.28)]"
                    style={{ transform: "translateZ(28px)" }}
                  >
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#C8A45D]">
                      NUCLEUS // {activeNode.category}
                    </span>
                    <span className="mt-0.5 font-display text-lg font-semibold text-[#EDE6D8]">
                      {activeNode.name}
                    </span>
                  </div>

                  {/* Orbiting Connected Satellite Pills on Left & Right Sides */}
                  <div
                    className="pointer-events-none absolute inset-x-3 hidden items-center justify-between sm:flex"
                    style={{ transform: "translateZ(18px)" }}
                  >
                    <div className="flex flex-col gap-2">
                      {connectedNodes.slice(0, 2).map((cn) => (
                        <button
                          key={cn.id}
                          type="button"
                          onClick={() => setSelectedNodeId(cn.id)}
                          className="pointer-events-auto rounded-full border border-[#C8A45D]/40 bg-[#1E1B18]/90 px-3 py-1 font-mono-tech text-[10px] text-[#EDE6D8] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:border-[#C8A45D] hover:text-[#C8A45D]"
                        >
                          {cn.name}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {connectedNodes.slice(2, 4).map((cn) => (
                        <button
                          key={cn.id}
                          type="button"
                          onClick={() => setSelectedNodeId(cn.id)}
                          className="pointer-events-auto rounded-full border border-[#C8A45D]/40 bg-[#1E1B18]/90 px-3 py-1 font-mono-tech text-[10px] text-[#EDE6D8] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:border-[#C8A45D] hover:text-[#C8A45D]"
                        >
                          {cn.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Z-Layered Interactive Nodes Matrix */}
                <div
                  className="relative z-10 flex flex-wrap gap-2.5"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {visibleNodes.map((node) => {
                    const isSelected = node.id === activeNode.id;
                    const isConnected = connectedNodes.some(
                      (c) => c.id === node.id
                    );

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        aria-pressed={isSelected}
                        style={{
                          transform: isSelected
                            ? "translateZ(22px) scale(1.04)"
                            : isConnected
                              ? "translateZ(12px)"
                              : "translateZ(2px)",
                        }}
                        className={`group relative flex items-center gap-2 rounded-full border px-4 py-2.5 text-left font-mono-tech text-xs transition-all duration-200 ${
                          isSelected
                            ? "border-[#D4AF37] bg-[#C8A45D] font-semibold text-[#141210] shadow-[0_12px_26px_rgba(200,164,93,0.42)]"
                            : isConnected
                              ? "border-[#C8A45D]/55 bg-[#C8A45D]/18 text-[#EDE6D8] shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
                              : "border-white/15 bg-[#1E1B18] text-[#938A7B] hover:border-[#C8A45D]/55 hover:text-[#EDE6D8]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected
                              ? "bg-[#141210]"
                              : isConnected
                                ? "bg-[#C8A45D]"
                                : "bg-white/30"
                          }`}
                        />
                        <span>{node.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Connected Stack Footer Strip */}
                <div
                  className="relative z-10 mt-7 border-t border-white/10 pt-5"
                  style={{ transform: "translateZ(10px)" }}
                >
                  <p className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#938A7B]">
                    <Link2 className="h-3.5 w-3.5 text-[#C8A45D]" />
                    DIRECTLY INTEGRATED WITH {activeNode.name.toUpperCase()}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {connectedNodes.map((cn) => (
                      <button
                        key={cn.id}
                        type="button"
                        onClick={() => setSelectedNodeId(cn.id)}
                        className="rounded-full border border-white/15 bg-[#1E1B18] px-3 py-1 font-mono-tech text-[11px] text-[#EDE6D8] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                      >
                        {cn.name} · {cn.category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 3D Selected Technology Dossier Slab */}
          <div
            ref={rightRef}
            onPointerEnter={() => setRightHover(true)}
            onPointerMove={(e) =>
              handlePanelMove(e, rightRef, setRightTilt, setRightSheen)
            }
            onPointerLeave={() => {
              setRightHover(false);
              setRightTilt({ rx: 3, ry: -5 });
            }}
            className="relative lg:col-span-5"
            style={{ perspective: "1250px" }}
          >
            <div
              className="relative h-full"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${rightTilt.rx}deg) rotateY(${rightTilt.ry}deg)`,
                transition: rightHover
                  ? "transform 0.14s ease-out"
                  : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Grounded Cast Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 -bottom-5 h-7 rounded-full blur-xl"
                style={{
                  transform: "translateZ(-24px)",
                  background:
                    "radial-gradient(ellipse at center, rgba(0,0,0,0.58) 0%, transparent 75%)",
                }}
              />

              {/* Extruded Under-Plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-3 -bottom-2.5 rounded-[24px] border border-[#C8A45D]/25 bg-[var(--bg-subtle)]"
                style={{ transform: "translateZ(-12px)" }}
              />

              {/* Primary Dossier Face */}
              <div
                className="relative flex h-full flex-col justify-between rounded-[24px] border border-[#C8A45D]/40 bg-[var(--bg-elevated)] p-6 shadow-[0_28px_56px_-18px_rgba(0,0,0,0.65)] sm:p-8"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[23px] transition-opacity duration-300"
                  style={{
                    opacity: rightHover ? 0.9 : 0.35,
                    background: `radial-gradient(circle 250px at ${rightSheen.x}% ${rightSheen.y}%, rgba(228,202,146,0.14), transparent 72%)`,
                  }}
                />

                <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
                  <div style={{ transform: "translateZ(16px)" }}>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                      {activeNode.category}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-[var(--text-primary)]">
                      {activeNode.name}
                    </h3>
                  </div>

                  <p
                    className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    style={{ transform: "translateZ(10px)" }}
                  >
                    {activeNode.summary}
                  </p>

                  <div
                    className="mt-7 border-t border-[var(--border-hairline)] pt-5"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <p
                      className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                      style={{ transform: "translateZ(10px)" }}
                    >
                      PROJECTS USING {activeNode.name.toUpperCase()} (
                      {matchedProjects.length})
                    </p>

                    <div
                      className="mt-4 space-y-3"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {matchedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          style={{ transform: "translateZ(14px)" }}
                          className="group flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 shadow-[0_10px_22px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8A45D]/55"
                        >
                          <div>
                            <p className="font-display text-sm font-semibold text-[var(--text-primary)] group-hover:underline">
                              {project.title}
                            </p>
                            <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                              {project.primaryDomain}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[#C8A45D]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
