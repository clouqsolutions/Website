"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (null when reduced motion is on). */
export const useLenis = () => useContext(LenisContext);

/**
 * Smooth, eased page scrolling (Lenis). Native scroll position is kept, so
 * Framer Motion's useScroll and position: sticky keep working. Disabled for
 * visitors who prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      anchors: { offset: -16 },
      // Let nested scroll areas (carousels, menus, textareas) scroll natively.
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    // Publish on the next frame so consumers re-render once Lenis is running.
    const frame = requestAnimationFrame(() => setLenis(instance));
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
