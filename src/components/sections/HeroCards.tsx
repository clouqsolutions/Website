"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { CartlyMock, DocuMindMock, FlowPilotMock } from "@/components/work/Mockups";
import { SearchMock } from "@/components/work/SearchMock";
import { bundles, hero } from "@/data/clouqs";

const ease = [0.16, 1, 0.3, 1] as const;

/** Technologies named on the live clouqs.in. */
const stack = ["Angular", "NestJS", "MySQL", "Next.js", "AWS"];

/** One card per solution bundle. Tech chips come from each bundle's own bullet points. */
const cards = [
  {
    word: "Web & Apps",
    bundle: bundles[0],
    Visual: DocuMindMock,
    bg: "bg-moss",
    tech: ["Custom UI/UX", "Angular", "NestJS", "MySQL"],
  },
  {
    word: "SEO",
    bundle: bundles[1],
    Visual: SearchMock,
    bg: "bg-olive-deep",
    tech: ["Technical SEO", "Google Business Profile", "Site speed"],
  },
  {
    word: "E-Commerce",
    bundle: bundles[2],
    Visual: CartlyMock,
    bg: "bg-moss-2",
    tech: ["Payment gateways", "Inventory", "WhatsApp Business", "CRM APIs"],
  },
  {
    word: "SaaS",
    bundle: bundles[3],
    Visual: FlowPilotMock,
    bg: "bg-ink-3",
    tech: ["Multi-tenant", "Authentication", "Subscription billing", "Dashboards"],
  },
];

/**
 * Hero in the reference's structure: headline (left) and intro, actions and
 * stack (right) stay pinned while four large software cards — one per
 * solution bundle — slide in sideways as you scroll. Small screens get a
 * swipeable row instead of the pin.
 */
export function HeroCards() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el) return;
      setDistance(window.innerWidth >= 1024 ? Math.max(0, el.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  });

  return (
    <section id="hero" ref={section} aria-labelledby="hero-title" className="relative bg-paper lg:h-[280vh]">
      <div className="flex flex-col lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-hidden">
        {/* Top: headline | intro, actions, stack */}
        <div className="wrap grid gap-7 pt-28 md:pt-32 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              {...fade(0.05)}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-fog px-3 py-1.5 text-xs font-medium text-ink/75"
            >
              <Code2 className="h-3.5 w-3.5 text-leaf-deep" aria-hidden />
              Custom Software Development
            </motion.p>
            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(2.7rem,5.3vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
            >
              <Line delay={0.15}>We Build It Right,</Line>
              <Line delay={0.25}>
                We Build It <span className="text-leaf-deep">Fast</span>
              </Line>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <motion.p {...fade(0.45)} className="pretty text-[1.02rem] leading-relaxed text-ink/75 md:text-[1.08rem]">
              {hero.sub}
            </motion.p>
            <motion.div {...fade(0.55)} className="mt-6 flex flex-wrap gap-3">
              <Link
                href={hero.primary.href}
                className="group inline-flex items-center gap-2 rounded-full bg-moss px-5 py-3 text-sm font-medium text-fog transition-colors hover:bg-ink"
              >
                {hero.primary.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link
                href={hero.secondary.href}
                className="inline-flex items-center rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
              >
                {hero.secondary.label}
              </Link>
            </motion.div>
            <motion.div {...fade(0.65)} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/10 pt-4">
              <span className="t-label text-[0.62rem] text-mute-dark">Built with</span>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.78rem] text-ink/70">
                {stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Cards */}
        <motion.div
          ref={track}
          style={{ x }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.45 }}
          className="mt-10 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-10 [scrollbar-width:none] md:gap-6 lg:mt-auto lg:overflow-visible lg:pb-[4vh]"
        >
          {cards.map((c, i) => (
            <Link
              key={c.word}
              href={`/#${c.bundle.id}`}
              className={`group relative isolate h-[72vw] max-h-[32rem] w-[86vw] shrink-0 snap-start overflow-hidden rounded-[1.5rem] md:h-[50vw] md:w-[68vw] lg:h-[max(17rem,calc(100svh-29.5rem))] lg:max-h-[40rem] lg:w-[min(56vw,58rem)] lg:rounded-[2rem] ${c.bg}`}
            >
              {/* Product screen with a light green wash */}
              <div className="absolute -right-[4%] top-[8%] w-[78%] rotate-[-4deg] transition-transform duration-[1.2s] ease-out-expo group-hover:rotate-[-2deg] group-hover:scale-[1.04]">
                <div className="mock relative opacity-95">
                  <c.Visual />
                  <div aria-hidden className="absolute inset-0 rounded-[1%] bg-moss/25 mix-blend-multiply" />
                </div>
              </div>
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(23_27_25/0.85),rgb(23_27_25/0.25)_50%,transparent_75%)]" />

              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-fog/95 px-3 py-1.5 font-mono text-[0.68rem] text-ink md:left-7 md:top-7">
                <Code2 className="h-3.5 w-3.5 text-leaf-deep" aria-hidden />
                {String(i + 1).padStart(2, "0")}
                <span className="hidden md:inline">· {c.bundle.title}</span>
              </span>
              <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-fog text-ink transition-transform duration-500 group-hover:rotate-45 md:right-7 md:top-7">
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </span>

              <span className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
                <span className="block font-display text-[clamp(2.6rem,6.4vw,6.6rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-fog">
                  {c.word}
                </span>
                <span className="mt-4 flex flex-wrap gap-1.5">
                  {c.tech.map((t) => (
                    <span key={t} className="rounded-full border border-fog/20 bg-fog/10 px-2.5 py-1 font-mono text-[0.62rem] text-fog/85 backdrop-blur md:text-[0.68rem]">
                      {t}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.24em] block overflow-hidden pb-[0.24em]">
      <motion.span className="block" initial={{ y: "140%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}
