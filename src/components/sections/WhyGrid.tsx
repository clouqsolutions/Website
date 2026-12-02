import { why } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** "Why Businesses Choose ClouQ" — big title over a ruled six-cell grid. */
export function WhyGrid({ index = "05" }: { index?: string }) {
  return (
    <section id="why-clouq" aria-labelledby="why-title" className="bg-charcoal pb-[var(--section-y)] pt-24 text-fog md:pt-32">
      <div className="wrap">
        <SectionLabel index={index}>{why.eyebrow}</SectionLabel>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <RevealLines
            id="why-title"
            className="font-display text-[clamp(2.6rem,6.4vw,6rem)] font-semibold leading-[0.98] tracking-[-0.055em] lg:col-span-8"
            lines={["Why Businesses", <span key="b" className="text-olive">Choose ClouQ</span>]}
          />
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="font-display text-xl font-medium leading-snug tracking-[-0.02em] text-fog/85">
              {why.intro}
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {why.items.map((it, i) => (
            <Reveal
              as="li"
              key={it.title}
              delay={(i % 3) * 0.08}
              className="group flex min-h-[18rem] flex-col justify-between bg-charcoal p-7 transition-colors duration-500 hover:bg-charcoal-2 md:p-9"
            >
              <span className="font-display text-[3.2rem] font-semibold leading-none tracking-[-0.05em] text-fog/10 transition-colors duration-500 group-hover:text-leaf">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.03em]">{it.title}</h3>
                <p className="pretty mt-3 text-[0.95rem] leading-relaxed text-mute">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
