"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, statusLabel, type Project } from "@/data/projects";
import { ProductPreview } from "@/components/work/ProductPreview";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";

const tones: Record<Project["tone"], { panel: string; text: string; muted: string; chip: string; line: string }> = {
  sage: { panel: "bg-sage", text: "text-ink", muted: "text-mute-dark", chip: "bg-ink text-fog", line: "border-line-dark" },
  sand: { panel: "bg-leaf-soft", text: "text-ink", muted: "text-mute-dark", chip: "bg-ink text-fog", line: "border-line-dark" },
  night: { panel: "bg-moss-2", text: "text-fog", muted: "text-mute", chip: "bg-leaf text-ink", line: "border-line" },
};

export function SelectedWork() {
  return (
    <section aria-labelledby="work-title" className="bg-paper text-ink">
      <div className="wrap pt-[var(--section-y)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="06" tone="light">
              Selected work
            </SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="work-title"
              className="t-h1"
              lines={["Built with purpose.", <span key="b" className="text-olive-deep">Engineered with precision.</span>]}
            />
            <Reveal delay={0.2}>
              <p className="pretty mt-8 max-w-xl leading-relaxed text-mute-dark">
                We&rsquo;re building our portfolio in the open. These are independent products we design and engineer
                end to end, to show how we think and build — not client projects. Each case study is updated as the
                product ships.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="wrap pb-[var(--section-y)] pt-16 md:pt-24">
        <div className="space-y-6 md:space-y-0">
          {projects.map((p, i) => (
            <ProjectPanel key={p.slug} project={p} i={i} total={projects.length} />
          ))}
        </div>
        <div className="mt-14 flex justify-center md:mt-20">
          <ArrowLink href="/work" variant="dark">
            View all work
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({ project: p, i, total }: { project: Project; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = tones[p.tone];
  // As the next panel slides over, this one recedes slightly.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, i === total - 1 ? 1 : 0.94]);
  const previewY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div ref={ref} className="md:sticky md:h-[min(92vh,60rem)]" style={{ top: `calc(5.5rem + ${i * 1.5}rem)` }}>
      <motion.article
        style={{ scale }}
        className={`group relative flex h-full origin-top flex-col overflow-hidden rounded-[1.25rem] md:rounded-[1.75rem] ${t.panel} ${t.text}`}
      >
        <Link href={`/work/${p.slug}`} className="absolute inset-0 z-20" aria-label={`${p.name} case study`} />

        <div className={`grid gap-6 border-b p-6 md:grid-cols-12 md:p-10 ${t.line}`}>
          <div className="md:col-span-5">
            <p className={`t-label ${t.muted}`}>
              {p.index} / {String(total).padStart(2, "0")}
            </p>
            <h3 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
              {p.name}
            </h3>
          </div>
          <div className="flex flex-col justify-between gap-6 md:col-span-6 md:col-start-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`t-label whitespace-nowrap rounded-full px-3 py-2 text-[0.58rem] sm:text-[0.62rem] ${t.chip}`}>{statusLabel[p.status]}</span>
              <span className={`t-label text-[0.62rem] ${t.muted}`}>{p.category}</span>
            </div>
            <p className="pretty max-w-md text-[1.02rem] leading-relaxed">{p.description}</p>
            <div className="flex items-end justify-between gap-6">
              <p className={`hidden text-sm sm:block ${t.muted}`}>{p.features.slice(0, 4).join(" · ")}</p>
              <span
                aria-hidden
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-45 ${t.line} group-hover:bg-current`}
              >
                <ArrowUpRight
                  className={`h-5 w-5 ${p.tone === "night" ? "group-hover:text-ink" : "group-hover:text-fog"}`}
                />
              </span>
            </div>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden px-4 pt-6 sm:px-10 md:px-16 md:pt-12">
          <motion.div style={{ y: previewY }} className="mx-auto max-w-5xl">
            <ProductPreview
              slug={p.slug}
              className="transition-transform duration-700 ease-out-expo group-hover:-translate-y-2"
            />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}
