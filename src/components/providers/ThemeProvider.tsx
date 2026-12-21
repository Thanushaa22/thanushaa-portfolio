"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleMode: (origin?: { x: number; y: number }) => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: "dark",
  toggleMode: () => {},
  setMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("tm_theme_mode_luxury");
    const nextMode: ThemeMode =
      saved === "dark" || saved === "light" ? saved : "dark";
    document.documentElement.setAttribute("data-mode", nextMode);
    const id = requestAnimationFrame(() => {
      setModeState(nextMode);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const applyMode = useCallback(
    (next: ThemeMode, origin?: { x: number; y: number }) => {
      const commit = () => {
        setModeState(next);
        document.documentElement.setAttribute("data-mode", next);
        window.localStorage.setItem("tm_theme_mode_luxury", next);
      };

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (
        typeof doc.startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const x = origin?.x ?? window.innerWidth - 60;
        const y = origin?.y ?? 32;
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = doc.startViewTransition(commit);
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 620,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});
      } else {
        commit();
      }
    },
    []
  );

  const toggleMode = useCallback(
    (origin?: { x: number; y: number }) => {
      applyMode(mode === "light" ? "dark" : "light", origin);
    },
    [applyMode, mode]
  );

  return (
    <ThemeContext.Provider
      value={{ mode, toggleMode, setMode: (m) => applyMode(m) }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeMode() {
  return useContext(ThemeContext);
}
