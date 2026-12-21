"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { DOORS, type DoorSpec } from "@/data/doors";
import { getProjectsByCategory } from "@/data/projects";
import { EASE_EDITORIAL } from "@/lib/motion";
import { ArchedDoorsWall } from "./ArchedDoorsWall";
import { DoorRoomView } from "@/components/projects/DoorRoomView";

export function InteractiveCorridor() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [openingSlug, setOpeningSlug] = useState<string | null>(null);
  const [zoomOriginPct, setZoomOriginPct] = useState(50);
  const [activeRoomDoor, setActiveRoomDoor] = useState<DoorSpec | null>(null);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      if (path.startsWith("/doors/")) {
        const slug = path.replace("/doors/", "").replace(/\/$/, "");
        const matched = DOORS.find((d) => d.slug === slug) ?? null;
        setActiveRoomDoor(matched);
      } else {
        setActiveRoomDoor(null);
        setOpeningSlug(null);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    if (activeRoomDoor) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeRoomDoor]);

  const activeMobileDoor = DOORS[activeIndex] ?? DOORS[0];

  const handleEnterDoor = useCallback(
    (door: DoorSpec, index: number, originPct?: number) => {
      if (openingSlug || activeRoomDoor) return;
      setHoveredSlug(null);
      setActiveIndex(index);
      setZoomOriginPct(
        typeof originPct === "number"
          ? originPct
          : ((index + 0.5) / DOORS.length) * 100
      );
      setOpeningSlug(door.slug);

      setTimeout(() => {
        setActiveRoomDoor(door);
        window.history.pushState(
          { doorSlug: door.slug },
          "",
          `/doors/${door.slug}`
        );
      }, 620);
    },
    [activeRoomDoor, openingSlug]
  );

  const handleExitRoom = useCallback(() => {
    setActiveRoomDoor(null);
    setTimeout(() => {
      setOpeningSlug(null);
    }, 80);
    if (window.location.pathname.startsWith("/doors/")) {
      window.history.pushState({}, "", "/#corridor");
    }
  }, []);

  useEffect(() => {
    if (!activeRoomDoor) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleExitRoom();
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [activeRoomDoor, handleExitRoom]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (activeRoomDoor) {
      if (e.key === "Escape") {
        e.preventDefault();
        handleExitRoom();
      }
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(DOORS.length - 1, prev + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = DOORS[activeIndex];
      if (target) handleEnterDoor(target, activeIndex);
    }
  };

  return (
    <section
      id="corridor"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive architectural gallery wall"
      className="relative -mt-4 rounded-t-[2rem] border-t border-[var(--border-hairline)] bg-[var(--bg-wall)] pt-20 pb-16 transition-colors duration-500 focus:outline-none lg:pt-24 lg:pb-20"
    >
      {/* Centered Gallery Wall Heading (matches reference composition) */}
      <div className="mx-auto max-w-[1380px] px-4 text-center sm:px-8 lg:px-12">
        <div className="overflow-hidden">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            Great things happen behind{" "}
            <span className="text-luxury-gold">closed doors.</span>
          </motion.h2>
        </div>

        <p className="mt-4 text-sm text-[var(--text-secondary)] sm:text-base">
          Choose a door. Explore a different side of what I build.
        </p>
      </div>

      {/* Sculptural 3D Gallery Wall of 5 Fluted Arched Doors */}
      <div className="relative mt-8 lg:mt-10">
        <ArchedDoorsWall
          activeIndex={activeIndex}
          hoveredSlug={hoveredSlug}
          openingSlug={openingSlug}
          zoomOriginPct={zoomOriginPct}
          onHoverDoor={setHoveredSlug}
          onSelectDoor={handleEnterDoor}
          onChangeActiveIndex={setActiveIndex}
        />
      </div>

      {/* Mobile / Touch Active Door Details */}
      <div className="mx-auto mt-8 max-w-xl px-4 lg:hidden">
        <div className="border-t border-[var(--border-hairline)] pt-6">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            DOOR {activeMobileDoor.number} · {activeMobileDoor.telemetryCode}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-semibold text-[var(--text-primary)]">
            {activeMobileDoor.title}
          </h3>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {activeMobileDoor.tagline}
          </p>
          <ul className="mt-4 space-y-2">
            {activeMobileDoor.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => handleEnterDoor(activeMobileDoor, activeIndex)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-primary)]"
          >
            <span>Open Door</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Seamless Rounded-Corner Chamber Overlay */}
      <AnimatePresence>
        {activeRoomDoor && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeRoomDoor.title} Chamber`}
            initial={{ opacity: 0, scale: 0.94, borderRadius: "28px" }}
            animate={{ opacity: 1, scale: 1, borderRadius: "0px" }}
            exit={{ opacity: 0, scale: 0.94, borderRadius: "28px" }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            data-lenis-prevent
            className="fixed inset-0 z-[85] overflow-y-auto bg-[var(--bg-primary)] shadow-2xl"
          >
            <DoorRoomView
              door={activeRoomDoor}
              projects={getProjectsByCategory(activeRoomDoor.slug)}
              onBackToCorridor={handleExitRoom}
              onSelectDoorInRoom={(nextDoor) => {
                setActiveRoomDoor(nextDoor);
                window.history.replaceState(
                  { doorSlug: nextDoor.slug },
                  "",
                  `/doors/${nextDoor.slug}`
                );
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
