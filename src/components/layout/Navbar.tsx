"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { DOORS } from "@/data/doors";
import { BrandMonogram } from "@/components/ui/BrandMonogram";
import { EASE_EDITORIAL } from "@/lib/motion";

const PRIMARY_NAV = [
  { label: "Home", href: "/#home" },
  { label: "Explore Work", href: "/#corridor" },
  { label: "My Story", href: "/#story" },
  { label: "Skills", href: "/#tech-lab" },
  { label: "Contact", href: "/#contact" },
];

const OVERLAY_ITEMS = [
  { number: "01", label: "Home", href: "/#home", preview: "Overview, spiral flip-calendar & portrait" },
  { number: "02", label: "Explore Work", href: "/#corridor", preview: "Five arched fluted doors across engineering & AI" },
  { number: "03", label: "My Story", href: "/#story", preview: "BCA to MCA, iStudio, Mphasis & independent AI craft" },
  { number: "04", label: "Technology Lab", href: "/#tech-lab", preview: "Interactive node constellation mapped to 11 projects" },
  { number: "05", label: "Contact", href: "/#contact", preview: "5-step interactive enquiry wizard" },
];

export function Navbar({ onOpenContact }: { onOpenContact?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(OVERLAY_ITEMS[0]);
  const [kolkataTime, setKolkataTime] = useState<string>("--:--");
  const [kolkataDate, setKolkataDate] = useState<string>("");
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        const dateStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(new Date());
        setKolkataTime(timeStr);
        setKolkataDate(dateStr);
      } catch {
        setKolkataTime("IST");
        setKolkataDate("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  // Smart auto-hide header on scroll down (matches reference .hdr.stuck / .hdr.away)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 24);
      if (y > 220 && y > lastScrollY.current + 6) {
        setAway(true);
      } else if (y < lastScrollY.current - 6 || y <= 180) {
        setAway(false);
      }
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          stuck
            ? "border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/90 backdrop-blur-md"
            : "border-b border-transparent bg-[var(--bg-primary)]/75 backdrop-blur-sm"
        } ${away && !menuOpen ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 pl-4 pr-12 sm:pl-8 sm:pr-16">
          <div className="flex items-center gap-6">
            <Link
              href="/#home"
              className="group flex items-center gap-2.5 text-[var(--text-primary)]"
              aria-label="Thanusha M Home"
            >
              <BrandMonogram
                size={30}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <span className="hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight sm:inline">
                Thanusha M
              </span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 xl:flex"
            >
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    if (item.label === "Contact" && onOpenContact) {
                      e.preventDefault();
                      onOpenContact();
                    }
                  }}
                  className="text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={PROFILE.resumePath}
                download="Thanusha_M_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 2xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A45D] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8A45D]" />
              </span>
              <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                {PROFILE.availabilityText}
              </span>
            </div>

            <div
              aria-label="Local time in Asia/Kolkata"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] tabular-nums sm:px-3"
            >
              <span className="hidden text-[var(--text-muted)] md:inline">
                Local time ·
              </span>
              <span className="font-medium">{kolkataTime}</span>
              {kolkataDate && (
                <span className="hidden font-medium sm:inline">
                  · {kolkataDate}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            data-lenis-prevent
            className="fixed inset-0 z-[95] flex flex-col justify-between overflow-y-auto bg-[#141210] px-6 py-6 text-[#EDE6D8] sm:px-12 sm:py-10"
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-5">
              <div className="flex items-center gap-3">
                <BrandMonogram size={34} className="text-[#EDE6D8]" />
                <div>
                  <p className="font-display text-sm font-semibold text-[#EDE6D8]">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs text-[#CEC5B4]">
                    {PROFILE.availabilityText}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/40 px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#EDE6D8] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>

            <div className="my-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <nav aria-label="Overlay navigation" className="flex flex-col gap-2 lg:col-span-7">
                {OVERLAY_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.04,
                      duration: 0.42,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <Link
                      href={item.href}
                      onMouseEnter={() => setHoveredPreview(item)}
                      onFocus={() => setHoveredPreview(item)}
                      onClick={(e) => {
                        setMenuOpen(false);
                        if (item.label === "Contact" && onOpenContact) {
                          e.preventDefault();
                          onOpenContact();
                        }
                      }}
                      className="group flex items-baseline gap-4 py-1.5"
                    >
                      <span className="font-mono-tech text-xs text-[#938A7B] transition-colors group-hover:text-[#C8A45D]">
                        {item.number}
                      </span>
                      <span className="font-display text-3xl font-semibold tracking-tight text-[#EDE6D8] transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[#C8A45D] sm:text-5xl">
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="hidden space-y-6 rounded-3xl border border-[#C8A45D]/20 bg-[#1E1B18] p-8 lg:col-span-5 lg:block">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                    PREVIEW // {hoveredPreview.number}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#EDE6D8]">
                    {hoveredPreview.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CEC5B4]">
                    {hoveredPreview.preview}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#938A7B]">
                    DIRECT CHAMBERS
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {DOORS.map((d) => (
                      <Link
                        key={d.id}
                        href={`/doors/${d.slug}`}
                        onClick={() => setMenuOpen(false)}
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#EDE6D8] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                      >
                        {d.number} · {d.shortTitle}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#CEC5B4] transition-colors hover:text-[#C8A45D]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono-tech text-xs text-[#938A7B] tabular-nums">
                  BLR · {kolkataTime}
                </span>
                <a
                  href={PROFILE.resumePath}
                  download="Thanusha_M_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A45D] px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#141210] transition-colors hover:bg-[#E4CA92]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
