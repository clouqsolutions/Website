"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LivePreview } from "@/components/home/LivePreview";

/**
 * The live demos enter like a showreel: the panel starts inset with rounded
 * corners and grows to full-bleed as it reaches the top of the screen.
 */
export function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.1"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <div ref={ref} className="bg-paper pt-3">
      <motion.div style={{ scale, borderRadius: radius }} className="origin-top overflow-hidden will-change-transform">
        <LivePreview index="01" />
      </motion.div>
    </div>
  );
}
