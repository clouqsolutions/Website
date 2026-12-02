"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

/**
 * Scroll-linked text reveal: each word brightens from faint to full opacity as
 * the paragraph moves through the viewport. `accentWords` render in olive,
 * `warmWords` in leaf.
 */
export function ScrollWords({
  text,
  className,
  accentWords = [],
  warmWords = [],
}: {
  text: string;
  className?: string;
  accentWords?: string[];
  warmWords?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const clean = word.replace(/[.,]/g, "");
        const cls = warmWords.includes(clean)
          ? "text-leaf-deep"
          : accentWords.includes(clean)
            ? "text-olive-deep"
            : undefined;
        return reduce ? (
          <span key={i} className={cls}>
            {word}{" "}
          </span>
        ) : (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} cls={cls}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  cls,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  cls?: string;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={cls}>
        {children}
      </motion.span>{" "}
    </>
  );
}
