"use client";

import { useState } from "react";
import { ChevronsLeftRight, Check, X } from "lucide-react";
import { growth } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** "The Reality Check: Before vs. After ClouQ" — draggable comparison slider. */
export function BeforeAfter({ index = "05" }: { index?: string }) {
  const [pos, setPos] = useState(50);

  return (
    <section id="growth" aria-labelledby="growth-title" className="bg-paper text-ink">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index={index} tone="light">
              {growth.eyebrow}
            </SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="growth-title"
              className="t-h1"
              lines={[growth.title[0], <span key="b" className="text-leaf-deep">{growth.title[1]}</span>]}
            />
            <Reveal delay={0.15}>
              <p className="pretty mt-6 max-w-xl leading-relaxed text-mute-dark">{growth.intro}</p>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div className="relative select-none overflow-hidden rounded-[1.5rem]">
            {/* After (full width, underneath) */}
            <Panel side="after" />
            {/* Before (clipped from the right) */}
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Panel side="before" />
            </div>

            {/* Handle */}
            <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-fog" style={{ left: `${pos}%` }}>
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-fog text-ink shadow-xl">
                <ChevronsLeftRight className="h-5 w-5" aria-hidden />
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(pos)}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Compare before and after ClouQ"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-5 text-center text-sm text-mute-dark">{growth.hint}</p>
        </Reveal>
      </div>
    </section>
  );
}

function Panel({ side }: { side: "before" | "after" }) {
  const after = side === "after";
  const data = after ? growth.after : growth.before;
  return (
    <div className={`grid h-full min-h-[34rem] gap-8 p-6 sm:p-10 md:grid-cols-2 md:items-center ${after ? "bg-moss text-fog" : "bg-[#D9D8D0] text-ink"}`}>
      <div className={after ? "md:order-2" : ""}>
        <p className={`t-label ${after ? "text-olive" : "text-mute-dark"}`}>{after ? "After" : "Before"}</p>
        <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{data.title}</p>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2">
          {data.items.map((it) => (
            <li key={it.t} className="flex gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  after ? "bg-olive text-ink" : "bg-ink/10 text-ink/50"
                }`}
              >
                {after ? <Check className="h-3.5 w-3.5" aria-hidden /> : <X className="h-3.5 w-3.5" aria-hidden />}
              </span>
              <span>
                <span className="block font-semibold">{it.t}</span>
                <span className={`block text-sm leading-relaxed ${after ? "text-mute" : "text-mute-dark"}`}>{it.d}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`relative h-48 sm:h-60 ${after ? "md:order-1" : ""}`} aria-hidden>
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          {[50, 100, 150].map((y) => (
            <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.1" />
          ))}
          {after ? (
            <>
              <path d="M0 185 C 80 180, 120 150, 180 120 S 300 40, 400 18 L400 200 L0 200 Z" fill="var(--color-olive)" fillOpacity="0.18" />
              <path d="M0 185 C 80 180, 120 150, 180 120 S 300 40, 400 18" fill="none" stroke="var(--color-olive)" strokeWidth="3" />
              <circle cx="400" cy="18" r="6" fill="var(--color-leaf)" />
            </>
          ) : (
            <path d="M0 170 L60 172 L120 168 L180 171 L240 169 L300 172 L360 170 L400 171" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="6 6" />
          )}
        </svg>
        {after && (
          <span className="t-label absolute right-0 top-0 -translate-y-full rounded-full bg-leaf px-3 py-1.5 text-[0.6rem] text-ink">
            {growth.after.badge}
          </span>
        )}
      </div>
    </div>
  );
}
