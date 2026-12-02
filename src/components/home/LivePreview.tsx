"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, Lock, ShoppingCart, Users } from "lucide-react";
import { preview } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CrewTrack } from "@/components/demos/CrewTrack";
import { GlowBook } from "@/components/demos/GlowBook";
import { QuickCart } from "@/components/demos/QuickCart";

const demos = { crewtrack: CrewTrack, glowbook: GlowBook, quickcart: QuickCart } as const;
const icons = { crewtrack: Users, glowbook: CalendarClock, quickcart: ShoppingCart } as const;
const tints = { crewtrack: "bg-[#EEF5F2]", glowbook: "bg-[#FCF5EF]", quickcart: "bg-[#F5F5F1]" } as const;

/** "Interactive Demo" — three working mini-apps, as on the live clouqs.in. */
export function LivePreview({ index = "04" }: { index?: string }) {
  const [active, setActive] = useState<keyof typeof demos>("crewtrack");
  const current = preview.demos.find((d) => d.id === active)!;
  const Demo = demos[active];

  return (
    <section id="preview" data-pill="none" aria-labelledby="preview-title" className="bg-sage text-ink">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index={index} tone="light">
              {preview.eyebrow}
            </SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="preview-title"
              className="t-h1"
              lines={["See What We'd Build for", <span key="b" className="text-olive-deep">a Business Like Yours</span>]}
            />
            <Reveal delay={0.15}>
              <p className="pretty mt-6 max-w-xl leading-relaxed text-mute-dark">{preview.intro}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-12">
          <div role="tablist" aria-label="Choose a demo" className="grid gap-2 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:content-start">
            {preview.demos.map((d) => {
              const Icon = icons[d.id];
              const on = d.id === active;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="demo-panel"
                  onClick={() => setActive(d.id)}
                  className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                    on ? "border-ink bg-ink text-fog shadow-lg" : "border-ink/10 bg-paper/60 hover:border-ink/30 hover:bg-paper"
                  }`}
                >
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${on ? "bg-leaf text-ink" : "bg-ink/[0.06]"}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold tracking-[-0.02em]">{d.name}</span>
                    <span className={`block text-sm ${on ? "text-mute" : "text-mute-dark"}`}>{d.desc}</span>
                    <span className={`t-label mt-1.5 block text-[0.58rem] ${on ? "text-olive" : "text-olive-deep"}`}>{d.tag}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <div id="demo-panel" role="tabpanel" className="overflow-hidden rounded-[1.25rem] border border-ink/10 bg-paper shadow-[0_2rem_4rem_-2rem_rgb(0_0_0/0.35)]">
              <div className="flex items-center gap-3 border-b border-ink/10 bg-paper-2 px-4 py-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#82c5b3]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#94C2B7]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#609488]" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-paper px-3 py-1 font-mono text-xs text-mute-dark">
                  <Lock className="h-3 w-3 shrink-0" aria-hidden />
                  <span className="truncate">{current.url}</span>
                </span>
                <span className="t-label hidden text-[0.58rem] text-mute-dark sm:block">Powered by ClouQ</span>
              </div>
              <div className={`p-4 sm:p-6 ${tints[active]}`}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <Demo />
                </motion.div>
              </div>
            </div>
            <p className="mt-5 text-center text-sm text-mute-dark">{preview.footer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
