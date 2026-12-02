"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { capabilities } from "@/data/capabilities";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Capabilities grouped under four words, as in the footer blurb. */
const groups = [
  { word: "Design", items: ["UI/UX Design", "Business Branding"] },
  { word: "Engineering", items: ["Website Development", "Full Stack Development", "Cloud Solutions"] },
  { word: "Growth", items: ["GBP Optimization", "Local SEO", "E-Commerce Store"] },
  { word: "Scaling", items: ["SaaS Development", "Website Maintenance"] },
];
const ordered = groups.flatMap((g, gi) =>
  g.items.map((title) => ({ ...capabilities.find((c) => c.title === title)!, gi })),
);

const ROW = 5.25; // rem per row on desktop

/**
 * Pinned list: as you scroll, the numbered capabilities move up and the
 * current one lights; the group word on the left slides to match.
 */
export function CapabilityScroller() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActive(Math.min(ordered.length - 1, Math.max(0, Math.floor(p * ordered.length)))),
  );
  const group = ordered[active].gi;
  const listBox = useRef<HTMLDivElement>(null);
  const [boxH, setBoxH] = useState(560);
  useEffect(() => {
    const m = () => listBox.current && setBoxH(listBox.current.offsetHeight);
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);
  const rowPx = ROW * 16;

  return (
    <section id="capabilities" ref={ref} aria-labelledby="cap-title" className="relative bg-charcoal text-fog lg:h-[520vh]">
      {/* Desktop: pinned */}
      <div className="hidden h-[100svh] lg:sticky lg:top-0 lg:flex lg:flex-col">
        <div className="wrap pt-24">
          <SectionLabel index="02">Core Capabilities &amp; Advanced Builds</SectionLabel>
          <h2 id="cap-title" className="sr-only">
            Core Capabilities and Advanced Builds
          </h2>
        </div>
        <div className="wrap flex flex-1 items-center gap-10">
          {/* Group word */}
          <div className="relative h-[1.4em] w-1/2 overflow-hidden font-display text-[clamp(3.5rem,8vw,8rem)] font-semibold tracking-[-0.05em]" aria-hidden>
            <motion.div animate={{ y: `${(-group * 100) / groups.length}%` }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
              {groups.map((g) => (
                <p
                  key={g.word}
                  className="h-[1.4em] leading-[1.4em]"
                >
                  {g.word}
                  <span className="text-leaf">.</span>
                </p>
              ))}
            </motion.div>
          </div>

          {/* List */}
          <div ref={listBox} className="relative h-[min(36rem,62svh)] w-1/2 overflow-hidden [mask-image:linear-gradient(transparent,black_18%,black_82%,transparent)]">
            <motion.ol
              animate={{ y: boxH / 2 - (active + 0.5) * rowPx }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {ordered.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.slug} id={c.slug} style={{ height: `${ROW}rem` }} className="flex flex-col justify-center">
                    <p className={`flex items-baseline gap-5 transition-colors duration-500 ${on ? "text-fog" : "text-fog/25"}`}>
                      <span className={`t-label ${on ? "text-leaf" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[clamp(1.5rem,2.4vw,2.3rem)] font-semibold tracking-[-0.035em]">{c.title}</span>
                    </p>
                    <p
                      className={`ml-[2.6rem] mt-1 max-w-md text-sm leading-snug text-mute transition-opacity duration-500 ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {c.short}
                    </p>
                  </li>
                );
              })}
            </motion.ol>
          </div>
        </div>
        <div className="wrap pb-10">
          <div className="h-px bg-line">
            <motion.div className="h-full origin-left bg-leaf" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: grouped list */}
      <div className="wrap section-y lg:hidden">
        <SectionLabel index="02">Core Capabilities &amp; Advanced Builds</SectionLabel>
        {groups.map((g) => (
          <div key={g.word} className="mt-12">
            <p className="font-display text-[clamp(2.6rem,10vw,4rem)] font-semibold tracking-[-0.05em]">
              {g.word}
              <span className="text-leaf">.</span>
            </p>
            <ul className="mt-4 border-t border-line">
              {g.items.map((t) => {
                const c = ordered.find((o) => o.title === t)!;
                return (
                  <li key={t} className="border-b border-line py-4">
                    <Link href={`/services#${c.slug}`} className="block">
                      <span className="font-display text-xl font-semibold tracking-[-0.02em]">{c.title}</span>
                      <span className="mt-1 block text-sm text-mute">{c.short}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
