"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RevealLines } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Glow } from "@/components/ui/Glow";
import { BusinessSuiteCard } from "./BusinessSuiteCard";
import { hero } from "@/data/clouqs";

const ease = [0.16, 1, 0.3, 1] as const;

/** Hero with the live clouqs.in copy, stats and Business Suite card. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  });

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-24 md:pt-28"
    >
      <Glow />
      <motion.div style={{ y, opacity }} className="wrap flex flex-1 flex-col justify-center">
        <div className="grid items-center gap-14 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p {...fade(0.1)} className="t-label flex items-center gap-3 text-mute">
              <span aria-hidden className="h-1.5 w-1.5 bg-leaf" />
              ClouQ Solutions
            </motion.p>

            <RevealLines
              as="h1"
              id="hero-title"
              trigger="mount"
              delay={0.2}
              className="mt-7 font-display text-[clamp(2.4rem,4.6vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.045em]"
              lines={[
                <>
                  We Build It <span className="text-olive">Right,</span>
                </>,
                <>
                  We Build It <span className="text-leaf">Fast</span>
                </>,
              ]}
            />

            <motion.p {...fade(0.6)} className="pretty mt-6 max-w-lg leading-relaxed text-mute md:text-[1.05rem]">
              {hero.sub}
            </motion.p>

            <motion.div {...fade(0.75)} className="mt-9 flex flex-wrap items-center gap-3">
              <ArrowLink href={hero.primary.href}>{hero.primary.label}</ArrowLink>
              <ArrowLink href={hero.secondary.href} variant="outline">
                {hero.secondary.label}
              </ArrowLink>
            </motion.div>

            <motion.dl {...fade(0.9)} className="mt-12 flex max-w-md gap-8 border-t border-line pt-6 sm:gap-12">
              {hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="t-label mt-2 text-[0.62rem] text-mute">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold tracking-[-0.03em] text-fog">{s.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="lg:col-span-5"
          >
            <BusinessSuiteCard />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
