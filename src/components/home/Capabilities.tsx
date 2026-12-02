"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Editorial capability index. Desktop: hovering a row updates a sticky detail
 * panel. Mobile/touch: rows expand in place like an accordion.
 */
export function Capabilities({ index = "01" }: { index?: string }) {
  const [active, setActive] = useState(0);
  const current = capabilities[active];

  // Open the capability named in the URL hash (footer links: /services#local-seo).
  useEffect(() => {
    const sync = () => {
      const i = capabilities.findIndex((c) => c.slug === window.location.hash.slice(1));
      if (i >= 0) setActive(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section aria-labelledby="capabilities-title" className="bg-charcoal text-fog">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index={index}>Capabilities</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="capabilities-title"
              className="t-h1"
              lines={["Core Capabilities", <span key="b" className="text-olive">& Advanced Builds</span>]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
          <ol className="border-t border-line lg:col-span-7">
            {capabilities.map((c, i) => {
              const isActive = i === active;
              return (
                <li key={c.slug} id={c.slug} className="scroll-mt-32 border-b border-line">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`cap-${c.slug}`}
                    className="group relative grid w-full grid-cols-[3rem_1fr_auto] items-center gap-2 py-6 text-left md:grid-cols-[4.5rem_1fr_auto] md:py-7"
                  >
                    <span className={`t-label transition-colors duration-500 ${isActive ? "text-leaf" : "text-mute"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.35rem,2.6vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.035em] transition-all duration-500 ease-out-expo ${
                        isActive ? "translate-x-0 text-fog lg:translate-x-3" : "text-fog/45 group-hover:text-fog/80"
                      }`}
                    >
                      {c.title}
                    </span>
                    <span
                      aria-hidden
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${
                        isActive ? "rotate-45 border-leaf bg-leaf text-ink" : "border-line text-mute"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                    <span
                      aria-hidden
                      className={`absolute bottom-[-1px] left-0 h-px bg-leaf transition-[width] duration-700 ease-out-expo ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </button>

                  {/* Inline details for small screens */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`cap-${c.slug}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-8 pl-12 md:pl-[4.5rem]">
                          <p className="pretty max-w-lg leading-relaxed text-mute">{c.description}</p>
                          <Tags tags={c.tags} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Sticky detail panel for large screens */}
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-32">
              <div className="relative min-h-[22rem] border-l border-line pl-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease }}
                  >
                    <p className="font-display text-[6rem] font-semibold leading-none tracking-[-0.06em] text-olive/25">
                      {String(active + 1).padStart(2, "0")}
                    </p>
                    <p className="t-label mt-6 text-leaf">{current.group}</p>
                    <p className="t-h3 mt-3 text-fog">{current.short}</p>
                    <p className="pretty mt-4 leading-relaxed text-mute">{current.description}</p>
                    <Tags tags={current.tags} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <Reveal className="mt-10 pl-10">
                <ArrowLink href="#services" variant="ghost">
                  See our solution bundles
                </ArrowLink>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:hidden">
          <Link href="#services" className="text-fog underline decoration-olive underline-offset-4">
            See our solution bundles
          </Link>
        </div>
      </div>
    </section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Typical technologies">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-line px-3 py-1.5 font-mono text-[0.7rem] text-mute">
          {t}
        </li>
      ))}
    </ul>
  );
}
