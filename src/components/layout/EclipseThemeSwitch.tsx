"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useThemeMode } from "@/components/providers/ThemeProvider";

/**
 * Reference-inspired ceiling-mounted braided pull-cord & turned wooden teardrop handle.
 * Mounted once at root layout so it hangs cleanly at top-right across all views.
 */
export function EclipseThemeSwitch() {
  const { mode, toggleMode } = useThemeMode();
  const isDark = mode === "dark";
  const [pulled, setPulled] = useState(false);

  const handlePull = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPulled(true);
    setTimeout(() => setPulled(false), 340);
    toggleMode({
      x: rect.left + rect.width / 2,
      y: rect.bottom - 18,
    });
  };

  return (
    <div className="pointer-events-none fixed top-0 right-3 z-[88] sm:right-6">
      <motion.button
        type="button"
        onClick={handlePull}
        aria-label={`Pull cord to turn lights ${isDark ? "on" : "off"}`}
        aria-pressed={!isDark}
        data-cursor={isDark ? "Lights On" : "Lights Off"}
        initial={false}
        animate={{ y: pulled ? 20 : 0 }}
        whileHover={{ y: 6 }}
        transition={{ type: "spring", stiffness: 360, damping: 16 }}
        className="group pointer-events-auto flex flex-col items-center focus:outline-none"
      >
        {/* Woven Braided Rope / Cord */}
        <span
          aria-hidden="true"
          className="block h-[26px] w-[3px] shadow-[1px_0_4px_rgba(0,0,0,0.45)] transition-[height] duration-300 group-hover:h-[32px] sm:h-[112px] sm:group-hover:h-[120px]"
          style={{
            backgroundImage: isDark
              ? "repeating-linear-gradient(135deg, #D8CEBC 0px, #D8CEBC 2px, #8F8270 2px, #8F8270 4px)"
              : "repeating-linear-gradient(135deg, #8B7355 0px, #8B7355 2px, #C8B092 2px, #C8B092 4px)",
          }}
        />

        {/* Turned Brass Ferrule Collar */}
        <span
          aria-hidden="true"
          className="block h-2 w-2.5 rounded-t-[2px] border-t border-[#F7E9C2]/70 shadow-sm"
          style={{
            background:
              "linear-gradient(90deg, #7A5A1E 0%, #E7CE8A 48%, #987526 100%)",
          }}
        />

        {/* Turned Walnut / Rosewood Teardrop Pull-Handle */}
        <span
          aria-hidden="true"
          className="relative -mt-[1px] block h-7 w-[18px] shadow-[0_10px_20px_-4px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:rotate-3 sm:h-9 sm:w-[22px]"
          style={{
            borderRadius: "46% 46% 52% 52% / 34% 34% 66% 66%",
            background: isDark
              ? "radial-gradient(circle at 32% 30%, #B06A42 0%, #6D3A21 52%, #2E170C 100%)"
              : "radial-gradient(circle at 32% 30%, #D9965B 0%, #8C4E27 52%, #3D1F0D 100%)",
            boxShadow: isDark
              ? "0 10px 20px -4px rgba(0, 0, 0, 0.7), inset 0 1px 2px rgba(255, 224, 190, 0.35)"
              : "0 10px 22px -4px rgba(166, 130, 62, 0.55), 0 0 14px rgba(212, 175, 55, 0.45), inset 0 1px 2px rgba(255, 236, 200, 0.55)",
          }}
        >
          {/* Specular studio highlight down the turned knob */}
          <span
            className="absolute top-1.5 left-1 h-5 w-1.5 rounded-full opacity-35 blur-[0.5px]"
            style={{
              background:
                "linear-gradient(to bottom, #FFFFFF, rgba(255,255,255,0))",
            }}
          />
        </span>
      </motion.button>
    </div>
  );
}
