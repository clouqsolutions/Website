import { ScrollWords } from "@/components/motion/ScrollWords";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { footerCopy, why } from "@/data/clouqs";

/** Large leaf statement card with a scroll-lit paragraph and a marquee foot. */
export function StatementCard() {
  return (
    <section aria-label="About ClouQ" className="bg-paper px-3 pb-3 pt-10 sm:px-5 md:pt-16 2xl:px-10">
      <Reveal y={60} className="relative flex min-h-[85svh] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-olive text-ink md:rounded-[2.25rem]">
        <div className="px-6 pt-10 sm:px-10 md:px-16 md:pt-16">
          <p className="t-label text-ink/60">ClouQ Solutions</p>
          <ScrollWords
            className="mt-8 max-w-[24ch] font-display text-[clamp(1.9rem,4.4vw,4.4rem)] font-semibold leading-[1.08] tracking-[-0.04em]"
            text={footerCopy.blurb}
            accentWords={[]}
          />
          <p className="mt-10 max-w-md text-[1.05rem] leading-relaxed text-ink/75">{why.intro}</p>
        </div>
        <Marquee
          items={["Design.", "Engineering.", "Scaling."]}
          separator={<span className="px-[0.3em]" />}
          className="pb-4 pt-14 font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-[1.25] tracking-[-0.05em] text-ink/15"
          duration={28}
        />
      </Reveal>
    </section>
  );
}
