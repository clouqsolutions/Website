"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gauge, Rocket, Search, TrendingUp, Users, Wallet } from "lucide-react";
import { businessSuite } from "@/data/clouqs";

const icons = { growth: Users, revenue: Wallet, system: Gauge } as const;
const bars: Record<string, number[]> = {
  growth: [32, 40, 36, 52, 48, 62, 58, 74, 70, 86],
  revenue: [20, 28, 34, 30, 44, 52, 50, 64, 76, 90],
  system: [88, 92, 90, 95, 94, 97, 96, 98, 99, 99],
};

/** The "ClouQ Business Suite" analytics card from the live site, with working tabs. */
export function BusinessSuiteCard() {
  const [tab, setTab] = useState<(typeof businessSuite.tabs)[number]["id"]>("growth");
  const current = businessSuite.tabs.find((t) => t.id === tab)!;
  const Icon = icons[tab];

  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      <div className="rounded-[1.5rem] border border-line bg-ink-2/90 p-5 shadow-[0_2rem_4rem_-1.5rem_rgb(0_0_0/0.6)] backdrop-blur sm:p-6">
        <p className="t-label text-mute">{businessSuite.eyebrow}</p>
        <p className="mt-2 font-display text-xl font-semibold tracking-[-0.03em]">{businessSuite.title}</p>

        <div role="tablist" aria-label="Business suite metrics" className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-ink p-1">
          {businessSuite.tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full py-2 text-sm transition-colors ${
                tab === t.id ? "bg-olive font-medium text-ink" : "text-mute hover:text-fog"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.div
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-sm text-mute">
                  <Icon className="h-4 w-4 text-olive" aria-hidden /> {current.metric}
                </p>
                <p className="mt-2 font-display text-[2.4rem] font-semibold leading-none tracking-[-0.04em]">
                  {current.value}
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-olive/15 px-3 py-1.5 text-sm font-medium text-olive">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden /> {current.delta}
              </span>
            </div>
            <div aria-hidden className="mt-6 flex h-24 items-end gap-1.5">
              {bars[tab].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.6, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex-1 rounded-t-[3px] ${i === bars[tab].length - 1 ? "bg-leaf" : "bg-olive/70"}`}
                />
              ))}
            </div>
          </motion.div>
      </div>

      {/* Floating chips */}
      {businessSuite.chips.map((c, i) => {
        const ChipIcon = i === 0 ? Rocket : Search;
        return (
          <motion.div
            key={c.k}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.15, duration: 0.7 }}
            className={`absolute hidden items-center gap-3 rounded-2xl border border-line bg-ink/95 px-4 py-3 shadow-xl sm:flex ${
              i === 0 ? "-left-10 bottom-10" : "-right-6 -top-6"
            }`}
          >
            <span className={`flex h-8 w-8 items-center justify-center rounded-full ${i === 0 ? "bg-leaf text-ink" : "bg-olive text-ink"}`}>
              <ChipIcon className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="t-label block text-[0.6rem] text-mute">{c.k}</span>
              <span className="text-sm font-medium">{c.v}</span>
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
