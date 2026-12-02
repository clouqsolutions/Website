"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { bundles, bundlesIntro } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Orb } from "@/components/layout/Header";

const tones = [
  // Distinct, high-contrast cards: charcoal, brand teal gradient, white, deep teal.
  "bg-[radial-gradient(120%_90%_at_100%_0%,rgb(130_197_179/0.22),transparent_55%)] bg-charcoal text-fog",
  "bg-[linear-gradient(135deg,#5d9788,#2f6c5d_70%)] text-fog",
  "bg-white text-ink shadow-[0_1.5rem_3rem_-1.5rem_rgb(12_38_34/0.25)] ring-1 ring-ink/10",
  "bg-[linear-gradient(135deg,#0f3832,#0c2622)] text-fog",
];

/** "Digital Solution Bundles" as a swipeable card carousel with a floating control pill. */
export function BundlesCarousel({ index = "04" }: { index?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 600) + 24), behavior: "smooth" });
  };

  return (
    <section id="services" data-pill="none" aria-labelledby="bundles-title" className="relative bg-mist pb-8 pt-[var(--section-y)] text-ink">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionLabel tone="light" index={index}>{bundlesIntro.eyebrow}</SectionLabel>
          <RevealLines
            id="bundles-title"
            className="mt-8 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]"
            lines={["Digital Solution", <span key="b" className="text-leaf-deep">Bundles</span>]}
          />
        </div>
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <p className="pretty leading-relaxed text-mute-dark">{bundlesIntro.intro}</p>
        </Reveal>
      </div>

      <div
        ref={track}
        data-lenis-prevent
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-6 [scrollbar-width:none] md:mt-20"
      >
        {bundles.map((b, i) => {
          const dark = tones[i].includes("text-fog");
          return (
            <article
              key={b.id}
              id={b.id}
              data-card
              className={`flex w-[88vw] shrink-0 snap-start flex-col rounded-[1.75rem] p-6 sm:p-9 md:w-[min(70vw,48rem)] md:rounded-[2rem] md:p-11 ${tones[i]}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className={`t-label rounded-full px-3 py-2 text-[0.62rem] ${dark ? "bg-fog/10" : "bg-ink/10"}`}>
                  Bundle {String(i + 1).padStart(2, "0")}
                </span>
                <Link
                  href="/#contact"
                  className={`group flex items-center gap-2 rounded-full py-2 pl-4 pr-2 text-sm font-medium ${dark ? "bg-fog text-ink" : "bg-ink text-fog"}`}
                >
                  {b.cta}
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${dark ? "bg-leaf" : "bg-leaf text-ink"}`}>
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </div>

              <h3 className="mt-14 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1] tracking-[-0.045em] md:mt-20">{b.title}</h3>
              <p className={`t-label mt-4 leading-relaxed ${dark ? "text-leaf-soft" : "text-ink/60"}`}>{b.tagline}</p>
              <p className={`pretty mt-6 max-w-xl leading-relaxed ${dark ? "text-fog/80" : "text-ink/80"}`}>{b.body}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {b.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[0.95rem] leading-snug">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dark ? "bg-leaf-soft/15 text-leaf-soft" : "bg-ink/10"}`}>
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
        <div className="w-px shrink-0" aria-hidden />
      </div>

      {/* Floating carousel controls */}
      <div className="sticky bottom-5 z-10 mt-6 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-full border border-line bg-ink-2/90 text-fog p-1.5 shadow-xl backdrop-blur">
          <button type="button" onClick={() => step(-1)} aria-label="Previous bundle" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-fog/10">
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next bundle" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-fog/10">
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
          <Orb className="h-10 w-10" />
        </div>
      </div>
    </section>
  );
}
