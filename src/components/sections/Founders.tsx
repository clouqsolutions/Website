import Image from "next/image";
import { team } from "@/data/content";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * "Meet the Founders" — two large portrait frames side by side.
 * Photos, names and roles come from `team` in src/data/content.ts. Put the
 * images in /public/team/ and set each member's `photo` (e.g. "/team/founder-1.jpg").
 */
export function Founders({ index = "07" }: { index?: string }) {
  return (
    <section id="founders" aria-labelledby="founders-title" className="bg-mist text-ink">
      <div className="wrap section-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index={index} tone="light">
              Founders
            </SectionLabel>
            <RevealLines
              id="founders-title"
              className="mt-8 font-display text-[clamp(2.6rem,6.4vw,6rem)] font-semibold leading-[0.98] tracking-[-0.055em]"
              lines={["The people", <span key="b" className="text-leaf-deep">behind ClouQ</span>]}
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="pretty leading-relaxed text-mute-dark">
              A focused two-person engineering team. Every project gets senior attention, and every conversation is
              with someone who builds.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
          {team.map((m, i) => {
            const placeholder = m.name.startsWith("[");
            return (
              <Reveal key={m.role} delay={i * 0.1} as="article">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#5d9788,#2f6c5d_55%,#0f3832)] md:rounded-[2rem]">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={placeholder ? m.role : `${m.name}, ${m.role}`}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        aria-hidden
                        className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(var(--color-fog)_1px,transparent_1px),linear-gradient(90deg,var(--color-fog)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]"
                      />
                      <span className="t-label relative rounded-full border border-fog/25 px-4 py-2 text-fog/70">
                        Photo to be added
                      </span>
                    </div>
                  )}
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgb(12_38_34/0.85),transparent)]" />
                  <span className="absolute left-5 top-5 rounded-full bg-fog/95 px-3 py-1.5 font-mono text-[0.68rem] text-ink md:left-7 md:top-7">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-x-5 bottom-5 text-fog md:inset-x-7 md:bottom-7">
                    <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                      {placeholder ? "Name to be added" : m.name}
                    </h3>
                    <p className="t-label mt-3 text-leaf-soft">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
