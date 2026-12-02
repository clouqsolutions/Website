import { ScrollWords } from "@/components/motion/ScrollWords";
import { IdeaSequence } from "./IdeaSequence";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Statement() {
  return (
    <section aria-labelledby="statement-title" className="relative bg-paper text-ink">
      <div className="wrap pb-20 pt-[var(--section-y)] md:pb-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="01" tone="light">
              Our thinking
            </SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="statement-title"
              className="t-display"
              lines={["Great software starts", "with a better way", "of thinking."]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-3 lg:pt-3">
            <p className="max-w-[16rem] text-sm leading-relaxed text-mute-dark">
              Before we write code, we make sure we understand the problem worth solving.
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <ScrollWords
              className="t-h2 balance max-w-[22ch] sm:max-w-none"
              accentWords={["thinking", "design"]}
              warmWords={["engineering", "real", "problems"]}
              text="We believe meaningful technology is built through clear thinking, thoughtful design and engineering that solves real problems."
            />
          </div>
        </div>
      </div>

      <IdeaSequence />
    </section>
  );
}
