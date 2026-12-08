"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { hero } from "@/data/clouqs";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Pinned section where each headline number flies toward the viewer in turn.
 * Small screens get a simple stacked list.
 */
export function StatsTunnel({ index = "07" }: { index?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = hero.stats.length;

  return (
    <section ref={ref} aria-labelledby="stats-title" className="relative bg-charcoal text-fog lg:h-[480vh]">
      <div className="hidden h-[100svh] overflow-hidden lg:sticky lg:top-0 lg:block">
        <div className="wrap pt-24">
          <SectionLabel index={index}>ClouQ in numbers</SectionLabel>
          <h2 id="stats-title" className="mt-8 font-display text-[clamp(2.6rem,6vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            Built Right.
            <br />
            <span className="text-mute">Built Fast.</span>
          </h2>
        </div>
        <div className="absolute inset-0 flex items-center justify-center [perspective:1200px]">
          {hero.stats.map((s, i) => (
            <Stat key={s.label} progress={scrollYProgress} i={i} n={n} value={s.value} label={s.label} />
          ))}
        </div>
      </div>

      <div className="wrap section-y lg:hidden">
        <SectionLabel index={index}>ClouQ in numbers</SectionLabel>
        <p className="mt-8 font-display text-[clamp(2.4rem,9vw,3.6rem)] font-semibold leading-none tracking-[-0.05em]">
          Built Right. <span className="text-mute">Built Fast.</span>
        </p>
        <dl className="mt-12 space-y-8">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-t border-line pt-6">
              <dt className="t-label mt-3 text-mute">{s.label}</dt>
              <dd className="font-display text-[clamp(4rem,18vw,6rem)] font-semibold leading-none tracking-[-0.06em] text-leaf">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Stat({ progress, i, n, value, label }: { progress: MotionValue<number>; i: number; n: number; value: string; label: string }) {
  // Each number gets a slice of the scroll: it arrives, then holds perfectly
  // sharp and still for most of its slice, then leaves. Blur only appears
  // during the short arrive/leave phases.
  const span = 1 / n;
  const start = i * span;
  const end = start + span;
  const inEnd = start + span * 0.22; // fully arrived
  const outStart = end - span * 0.2; // starts leaving
  const scale = useTransform(progress, [start, inEnd, outStart, end], [0.7, 1, 1, 1.35]);
  const opacity = useTransform(progress, [start, inEnd, outStart, end], [0, 1, 1, 0]);
  const blur = useTransform(progress, [start, inEnd, outStart, end], ["blur(6px)", "blur(0px)", "blur(0px)", "blur(6px)"]);
  return (
    <motion.div style={{ scale, opacity, filter: blur }} className="absolute text-center">
      <p className="font-display text-[clamp(7rem,20vw,18rem)] font-semibold leading-none tracking-[-0.07em] text-leaf">{value}</p>
      <p className="t-label mt-6 text-sm text-fog/80">{label}</p>
    </motion.div>
  );
}
