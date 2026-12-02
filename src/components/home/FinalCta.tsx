import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Marquee } from "@/components/motion/Marquee";
import { site } from "@/lib/site";

export function FinalCta({
  title = ["Have an idea", "worth building?"],
  body = "Let's turn your next big idea into something real. Tell us what you're planning, and let's explore how we can build it together.",
}: {
  title?: string[];
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-leaf text-ink">
      <div className="border-b border-ink/15 py-4">
        <Marquee
          items={["Get a Free Consultation", "Build Product", "Say hello", "Get a Free Consultation", "Build Product", "Say hello"]}
          className="t-label text-ink/70"
          duration={30}
          reverse
        />
      </div>
      <div className="wrap py-[clamp(5rem,12vw,10rem)]">
        <RevealLines
          id="cta-title"
          className="t-mega"
          lines={title}
        />
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-5">
            <p className="pretty text-[1.1rem] leading-relaxed text-ink/80">{body}</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6 md:col-span-6 md:col-start-7 md:items-end">
            <ArrowLink href="/contact" variant="dark" className="text-base! px-8! py-4!">
              Get a Free Consultation
            </ArrowLink>
            <a
              href={`mailto:${site.email}`}
              className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold tracking-[-0.035em] underline decoration-ink/30 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-ink"
            >
              {site.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
