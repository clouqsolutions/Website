import { why } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function WhyClouq({ index = "02" }: { index?: string }) {
  return (
    <section id="why-clouq" aria-labelledby="why-title" className="bg-mist text-ink">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index={index} tone="light">
              {why.eyebrow}
            </SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="why-title"
              className="t-h1"
              lines={["Why Businesses", <span key="b" className="text-leaf-deep">Choose ClouQ</span>]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.03em]">
                &ldquo;We&rsquo;re not a 50-person agency and that&rsquo;s{" "}
                <span className="text-leaf-deep">exactly why we work.</span>&rdquo;
              </p>
            </div>
          </Reveal>

          <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {why.items.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 2) * 0.08} className="border-t border-line-dark py-8">
                <span className="t-label text-leaf-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.03em]">
                  {p.title}
                </h3>
                <p className="pretty mt-3 leading-relaxed text-mute-dark">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
