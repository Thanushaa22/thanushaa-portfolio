"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function CustomCursor() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const prevStateRef = useRef({
    visible: false,
    flipLeft: false,
    label: "",
    active: false,
  });
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [flipLeft, setFlipLeft] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      prevStateRef.current.label = "";
      prevStateRef.current.active = false;
      setLabel("");
      setActive(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const prev = prevStateRef.current;

      if (!prev.visible) {
        prev.visible = true;
        setVisible(true);
      }

      const nextFlip = e.clientX > window.innerWidth - 190;
      if (nextFlip !== prev.flipLeft) {
        prev.flipLeft = nextFlip;
        setFlipLeft(nextFlip);
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, select, textarea");

      const nextLabel = cursorTarget ? cursorTarget.getAttribute("data-cursor") || "" : "";
      const nextActive = Boolean(cursorTarget || interactive);

      if (nextLabel !== prev.label) {
        prev.label = nextLabel;
        setLabel(nextLabel);
      }
      if (nextActive !== prev.active) {
        prev.active = nextActive;
        setActive(nextActive);
      }
    };

    const onLeave = () => {
      if (prevStateRef.current.visible) {
        prevStateRef.current.visible = false;
        setVisible(false);
      }
    };
    const onDown = () => {
      if (prevStateRef.current.label !== "") {
        prevStateRef.current.label = "";
        setLabel("");
      }
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] hidden lg:block">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`rounded-full transition-all duration-200 ${
            label
              ? "h-2 w-2 bg-[#C8A45D]"
              : active
                ? "h-3 w-3 bg-[#C8A45D] scale-125"
                : "h-2 w-2 bg-[var(--text-primary)] opacity-70"
          }`}
        />
      </div>
      <div
        ref={pillRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        {label ? (
          <div
            className={`mt-5 whitespace-nowrap rounded-full border border-[#C8A45D]/40 bg-[#141210] px-3 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#EDE6D8] shadow-xl ${
              flipLeft ? "-ml-4 -translate-x-full" : "ml-5"
            }`}
          >
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
            {label}
          </div>
        ) : active ? (
          <div className="h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--text-primary)]/30 transition-transform duration-200" />
        ) : null}
      </div>
    </div>
  );
}
