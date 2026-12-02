import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Team } from "@/components/home/Team";
import { FinalCta } from "@/components/home/FinalCta";
import { principles } from "@/data/content";
import { footerCopy, hero, why } from "@/data/clouqs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "ClouQ Solutions is a focused software engineering studio helping startups and businesses turn ideas into working digital products.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: `About — ${site.name}` },
};

const beliefs = [
  {
    k: "Clarity before code",
    v: "Most software problems are thinking problems first. We invest early in understanding the business, the users and the real constraints — so what we build is the right thing.",
  },
  {
    k: "Small team, full attention",
    v: "We deliberately take on a limited number of projects. You work directly with the engineers designing and building your product, from first call to launch.",
  },
  {
    k: "Built to be owned",
    v: "We write software your future team can read, maintain and extend. Clean architecture, sensible documentation and no lock-in.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About ClouQ"
        lines={["We Build It Right,", <span key="b" className="text-leaf-deep">We Build It Fast.</span>]}
        intro={hero.sub}
        aside={
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="t-label text-mute-dark">Focus</dt>
              <dd className="mt-2 text-ink/80">{footerCopy.blurb}</dd>
            </div>
            <div>
              <dt className="t-label text-mute-dark">Where we work</dt>
              <dd className="mt-2 text-ink/80">{footerCopy.office}</dd>
            </div>
          </dl>
        }
      />

      <section aria-labelledby="philosophy-title" className="bg-paper text-ink">
        <div className="wrap section-y">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel index="01" tone="light">
                Philosophy
              </SectionLabel>
            </div>
            <div className="lg:col-span-9">
              <h2 id="philosophy-title" className="sr-only">
                Our philosophy
              </h2>
              <ScrollWords
                className="t-h1"
                accentWords={["useful", "reliable"]}
                warmWords={["clear"]}
                text="We believe good software is useful, reliable and clear — to the people who use it and to the people who maintain it."
              />
            </div>
          </div>

          <div className="mt-20 grid gap-px overflow-hidden rounded-[1.25rem] bg-line-dark md:mt-28 md:grid-cols-3">
            {beliefs.map((b, i) => (
              <Reveal key={b.k} delay={i * 0.08} className="bg-paper p-8 md:p-10">
                <p className="t-label text-olive-deep">0{i + 1}</p>
                <h3 className="t-h3 mt-10 md:mt-16">{b.k}</h3>
                <p className="pretty mt-4 leading-relaxed text-mute-dark">{b.v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-charcoal text-fog">
        <div className="wrap section-y">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel index="02">{why.eyebrow}</SectionLabel>
            </div>
            <div className="lg:col-span-9">
              <RevealLines id="values-title" className="t-h1" lines={["Why Businesses", <span key="b" className="text-leaf">Choose ClouQ</span>]} />
            </div>
          </div>
          <ul className="mt-16 md:mt-24">
            {principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="t-label text-olive md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 md:col-span-5">{p.title}</h3>
                <p className="pretty leading-relaxed text-mute md:col-span-5 md:col-start-8">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Team index="03" />
      <FinalCta title={["Let's build", "something real."]} />
    </>
  );
}
