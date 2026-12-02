import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "./SectionLabel";

/** Opening block for inner pages: large left-aligned headline on paper. */
export function PageHero({
  label,
  lines,
  intro,
  aside,
}: {
  label: string;
  lines: React.ReactNode[];
  intro?: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className="bg-paper pb-16 pt-32 text-ink md:pb-24 md:pt-40">
      <div className="wrap">
        <Reveal>
          <SectionLabel tone="light">{label}</SectionLabel>
        </Reveal>
        <RevealLines
          as="h1"
          trigger="mount"
          delay={0.1}
          className="mt-8 font-display text-[clamp(2.8rem,6.6vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.055em] md:mt-10"
          lines={lines}
        />
        {(intro || aside) && (
          <div className="mt-12 grid gap-10 border-t border-line-dark pt-8 md:mt-16 md:grid-cols-12">
            {intro && (
              <Reveal delay={0.3} className="md:col-span-6">
                <p className="t-lead pretty text-ink/75">{intro}</p>
              </Reveal>
            )}
            {aside && (
              <Reveal delay={0.4} className="md:col-span-4 md:col-start-9">
                {aside}
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
