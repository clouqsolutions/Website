"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

const steps = [
  { word: "Ideas", note: "Where every product begins" },
  { word: "Design", note: "Clarity in every interaction" },
  { word: "Engineering", note: "Built to work, built to last" },
  { word: "Technology", note: "The right tools, chosen well" },
  { word: "Possibilities", note: "What it makes possible next" },
];

/**
 * A quiet, scroll-driven sequence: an idea travels through design,
 * engineering and technology to new possibilities. A rail fills as the
 * section scrolls past and each stage lights up in turn.
 */
export function IdeaSequence() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.7"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <div ref={ref} className="wrap pb-[var(--section-y)]">
      <p className="t-label mb-8 text-mute-dark">How an idea becomes a product</p>

      <div className="relative">
        {/* Rail: horizontal on desktop, vertical on mobile */}
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-line-dark lg:block">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-leaf" />
        </div>
        <div aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line-dark lg:hidden">
          <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-leaf" />
        </div>

        <ol className="grid lg:grid-cols-5">
          {steps.map((s, i) => (
            <Step key={s.word} step={s} i={i} progress={progress} />
          ))}
        </ol>
      </div>
    </div>
  );
}

function Step({
  step,
  i,
  progress,
}: {
  step: (typeof steps)[number];
  i: number;
  progress: MotionValue<number>;
}) {
  const at = i / (steps.length - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.12), at], [0, 1]);
  const opacity = useTransform(lit, [0, 1], [0.3, 1]);
  const last = i === steps.length - 1;
  const color = useTransform(lit, [0, 1], ["#A5AAA1", last ? "#2f6c5d" : "#171B19"]);

  return (
    <li className="relative pb-10 pl-8 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-10">
      <motion.span
        aria-hidden
        style={{ scale: lit }}
        className="absolute -left-[4px] top-1.5 h-[9px] w-[9px] bg-leaf lg:-top-[4px] lg:left-0"
      />
      <motion.div style={{ opacity }}>
        <p className="t-label text-olive-deep">{String(i + 1).padStart(2, "0")}</p>
        <motion.p
          style={{ color }}
          className="mt-4 font-display text-[clamp(1.5rem,2.1vw,2rem)] font-semibold leading-none tracking-[-0.035em]"
        >
          {step.word}
          {!last && (
            <span aria-hidden className="ml-2 hidden font-normal text-mute lg:inline">
              →
            </span>
          )}
        </motion.p>
        <p className="mt-3 max-w-[14rem] text-sm leading-relaxed text-mute-dark">{step.note}</p>
      </motion.div>
    </li>
  );
}
