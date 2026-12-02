import { contactCopy } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { DirectChannels } from "@/components/contact/DirectChannels";

/** "Launch your growth engine" — the enquiry section from the live site. */
export function ContactSection({ index = "08" }: { index?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-moss text-fog">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index={index}>{contactCopy.eyebrow}</SectionLabel>
            <RevealLines
              id="contact-title"
              className="t-h1 mt-8"
              lines={[contactCopy.title[0], <span key="b" className="text-leaf">{contactCopy.title[1]}</span>]}
            />
            <Reveal delay={0.15}>
              <p className="pretty mt-6 max-w-sm leading-relaxed text-mute">{contactCopy.intro}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-12 hidden lg:block">
              <DirectChannels tone="dark" />
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7 lg:col-start-6">
            <div className="rounded-[1.5rem] bg-paper p-6 text-ink sm:p-10">
              <EnquiryForm />
            </div>
          </Reveal>

          <div className="lg:hidden">
            <DirectChannels tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
