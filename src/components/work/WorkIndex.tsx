"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, statusLabel } from "@/data/projects";
import { ProductPreview } from "./ProductPreview";

/**
 * Portfolio index. On pointer devices a preview follows the cursor while
 * hovering a row; on touch screens each row shows its preview inline.
 */
export function WorkIndex() {
  const [hovered, setHovered] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24 });
  const sy = useSpring(y, { stiffness: 180, damping: 24 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <ol className="border-t border-line-dark">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line-dark">
            <Link
              href={`/work/${p.slug}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              className="group grid gap-6 py-10 md:grid-cols-12 md:items-center md:py-14"
            >
              <span className="t-label text-mute-dark md:col-span-1">{p.index}</span>
              <div className="md:col-span-6">
                <h2
                  className={`font-display text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.06em] transition-all duration-500 ease-out-expo ${
                    hovered !== null && hovered !== i ? "opacity-25" : ""
                  } group-hover:translate-x-2`}
                >
                  {p.name}
                </h2>
              </div>
              <div className="md:col-span-4">
                <p className="t-label text-olive-deep">{statusLabel[p.status]}</p>
                <p className="mt-3 text-sm text-mute-dark">{p.category}</p>
                <p className="pretty mt-3 leading-relaxed">{p.summary}</p>
              </div>
              <span className="hidden justify-end md:col-span-1 md:flex" aria-hidden>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-dark transition-all duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-fog">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </span>
              {/* Inline preview for touch/small screens */}
              <div className="md:hidden">
                <ProductPreview slug={p.slug} />
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {/* Floating cursor preview */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
      >
        <AnimatePresence>
          {hovered !== null && (
            <motion.div
              key={projects[hovered].slug}
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -translate-y-1/2 translate-x-8 w-[min(34vw,30rem)]"
            >
              <ProductPreview slug={projects[hovered].slug} label={false} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
