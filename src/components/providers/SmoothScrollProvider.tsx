"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function scrollToPageTop() {
  const handled = !window.dispatchEvent(
    new CustomEvent("portfolio:scroll-to-top", { cancelable: true })
  );
  if (!handled) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    const onScrollTop = (e: Event) => {
      e.preventDefault();
      lenis.scrollTo(0, { duration: 1.05 });
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      const href = target?.getAttribute("href");
      if (!href) return;

      const isHomeAnchor =
        href.startsWith("#") ||
        (href.startsWith("/#") && window.location.pathname === "/");
      if (!isHomeAnchor) return;

      const hash = href.slice(href.indexOf("#") + 1);
      if (!hash) return;
      const dest = document.getElementById(hash);
      if (!dest) return;

      e.preventDefault();
      lenis.scrollTo(dest, { offset: -72, duration: 1.0 });
      window.history.replaceState(null, "", `/#${hash}`);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("portfolio:scroll-to-top", onScrollTop);
    document.addEventListener("click", onAnchorClick);

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("portfolio:scroll-to-top", onScrollTop);
      document.removeEventListener("click", onAnchorClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
