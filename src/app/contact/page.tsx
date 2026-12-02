import type { Metadata } from "next";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { DirectChannels } from "@/components/contact/DirectChannels";
import { contactCopy, footerCopy } from "@/data/clouqs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Get a Free Consultation",
  description:
    "Tell ClouQ Solutions about your project. Quick form — we review every brief personally and get back to you within a few hours.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `Contact — ${site.name}` },
};

export default function ContactPage() {
  return (
    <section className="bg-paper text-ink">
      <div className="bg-paper pb-12 pt-32 text-ink md:pb-16 md:pt-40">
        <div className="wrap">
          <Reveal>
            <SectionLabel tone="light">{contactCopy.eyebrow}</SectionLabel>
          </Reveal>
          <RevealLines
            as="h1"
            trigger="mount"
            delay={0.1}
            className="mt-8 font-display text-[clamp(2.8rem,6.6vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.055em] md:mt-10"
            lines={[contactCopy.title[0], <span key="b" className="text-leaf-deep">{contactCopy.title[1]}</span>]}
          />
          <Reveal delay={0.3}>
            <p className="t-lead pretty mt-8 max-w-xl text-ink/75">{contactCopy.intro}</p>
          </Reveal>
        </div>
      </div>

      <div className="wrap grid gap-16 border-t border-line-dark pb-[var(--section-y)] pt-16 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="space-y-12 lg:sticky lg:top-32">
            <Reveal>
              <DirectChannels />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="t-label text-mute-dark">Location</p>
              <p className="mt-3 leading-relaxed">{footerCopy.office}</p>
            </Reveal>
          </div>
        </aside>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <h2 className="t-h2 mb-12">Project inquiry</h2>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
