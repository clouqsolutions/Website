"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Orb } from "./Header";
import { useMenu } from "./MenuContext";
import { useLenis } from "@/components/motion/SmoothScroll";

type Mode = "contact" | "top" | "none";

/**
 * Floating action pill at the bottom of the screen. Its content follows the
 * section in view: sections opt in with `data-pill="top" | "none"`; anything
 * else shows "Tell us about your needs".
 */
export function FloatingPill() {
  const pathname = usePathname();
  const { open, setOpen } = useMenu();
  const lenis = useLenis();
  const [mode, setMode] = useState<Mode>("contact");
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 240));

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-pill]")];
    const inView = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target as HTMLElement) : inView.delete(e.target as HTMLElement)));
        const current = [...inView].at(-1);
        setMode((current?.dataset.pill as Mode) ?? "contact");
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const contactHref = pathname === "/" ? "/#contact" : "/contact";
  const show = visible && !open && mode !== "none";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key={mode}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed bottom-5 z-40 flex items-center gap-2 rounded-full border border-line bg-ink/90 p-1.5 pl-5 text-sm text-fog shadow-[0_1rem_2rem_-1rem_rgb(0_0_0/0.5)] backdrop-blur-md ${
            mode === "top" ? "right-4 md:right-8" : "left-1/2 -translate-x-1/2"
          }`}
        >
          {mode === "top" ? (
            <button
              type="button"
              onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              className="group flex items-center gap-3"
            >
              <span className="whitespace-nowrap">Move to top</span>
              <Orb className="h-9 w-9" />
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fog/10 group-hover:bg-fog/20">
                <ArrowUp className="h-4 w-4" aria-hidden />
              </span>
            </button>
          ) : (
            <>
              <Link href={contactHref} className="group flex items-center gap-3">
                <span className="whitespace-nowrap">Tell us about your needs</span>
                <Orb className="h-9 w-9" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-full hover:bg-fog/10"
              >
                <span className="h-px w-4 bg-fog" />
                <span className="h-px w-4 bg-fog" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
