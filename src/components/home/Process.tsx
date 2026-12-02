"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { process } from "@/data/content";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Desktop: the section pins and the six stages travel horizontally as you
 * scroll, with a progress rail filling beneath. Mobile: a vertical timeline.
 */
export function Process() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section aria-labelledby="process-title" className="bg-ink text-fog">
      <div className="wrap pt-[var(--section-y)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="07">Approach</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="process-title"
              className="t-h1"
              lines={["From the first conversation", <span key="b" className="text-mute">to the final release.</span>]}
            />
          </div>
        </div>
      </div>

      {/* Desktop: pinned horizontal track */}
      <div ref={track} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.ol style={{ x }} className="flex gap-6 pl-[max(var(--gutter),calc((100vw-1480px)/2+var(--gutter)))]">
            {process.map((s, i) => (
              <li
                key={s.n}
                className="relative flex h-[min(62vh,34rem)] w-[min(30vw,26rem)] shrink-0 flex-col justify-between border-l border-line px-8 py-2"
              >
                <ProcessStep step={s} i={i} progress={progress} />
              </li>
            ))}
            <li className="flex w-[30vw] shrink-0 items-center px-8" aria-hidden>
              <p className="font-display text-[4.5rem] font-semibold leading-[0.95] tracking-[-0.05em] text-olive/30">
                Then we
                <br />
                do it again.
              </p>
            </li>
          </motion.ol>
          <div className="wrap mt-14">
            <div className="relative h-px bg-line">
              <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-leaf" />
            </div>
            <div className="mt-4 flex justify-between">
              {process.map((s) => (
                <span key={s.n} className="t-label text-mute">
                  {s.n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/tablet: vertical timeline */}
      <div className="wrap pb-[var(--section-y)] pt-16 lg:hidden">
        <ol className="relative border-l border-line">
          {process.map((s) => (
            <Reveal as="li" key={s.n} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] bg-leaf" />
              <p className="t-label text-olive">{s.n}</p>
              <h3 className="t-h2 mt-3">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-fog/85">{s.body}</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-mute">{s.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  i,
  progress,
}: {
  step: (typeof process)[number];
  i: number;
  progress: ReturnType<typeof useSpring>;
}) {
  const start = i / process.length;
  const opacity = useTransform(progress, [start - 0.12, start + 0.02], [0.35, 1]);
  const dot = useTransform(progress, [start - 0.05, start + 0.02], [0, 1]);
  return (
    <>
      <motion.span
        aria-hidden
        style={{ scale: dot }}
        className="absolute -left-[5px] top-0 h-[9px] w-[9px] bg-leaf"
      />
      <motion.div style={{ opacity }}>
        <p className="t-label text-olive">{step.n}</p>
        <h3 className="mt-6 font-display text-[clamp(2.5rem,4vw,4rem)] font-semibold leading-none tracking-[-0.05em]">
          {step.title}
        </h3>
      </motion.div>
      <motion.div style={{ opacity }}>
        <p className="text-[1.1rem] leading-relaxed text-fog/90">{step.body}</p>
        <p className="mt-3 text-sm leading-relaxed text-mute">{step.detail}</p>
      </motion.div>
    </>
  );
}
