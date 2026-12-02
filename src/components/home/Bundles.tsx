import { Check } from "lucide-react";
import { bundles, bundlesIntro } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";

/** "Digital Solution Bundles" — the four service packages from the live site. */
export function Bundles({ index = "03" }: { index?: string }) {
  return (
    <section id="services" aria-labelledby="bundles-title" className="bg-ink text-fog">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index={index}>{bundlesIntro.eyebrow}</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="bundles-title"
              className="t-h1"
              lines={["Digital Solution", <span key="b" className="text-olive">Bundles</span>]}
            />
            <Reveal delay={0.15}>
              <p className="pretty mt-6 max-w-xl leading-relaxed text-mute">{bundlesIntro.intro}</p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-16 md:mt-24">
          {bundles.map((b, i) => (
            <Reveal
              as="li"
              key={b.id}
              id={b.id}
              className="group grid scroll-mt-28 gap-8 border-t border-line py-12 transition-colors md:py-16 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="t-label text-leaf">Bundle {String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h2 mt-5">{b.title}</h3>
                <p className="t-label mt-5 leading-relaxed text-olive">{b.tagline}</p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="pretty leading-relaxed text-fog/85">{b.body}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {b.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[0.95rem] leading-snug text-fog/90">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ArrowLink href="/#contact" variant="outline">
                    {b.cta}
                  </ArrowLink>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
