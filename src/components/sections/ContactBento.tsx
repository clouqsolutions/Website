import { Clock } from "lucide-react";
import { contactCopy } from "@/data/clouqs";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { DirectChannels } from "@/components/contact/DirectChannels";

/** "Launch Your Growth Engine" as a bento: title, guarantee card, channels, form. */
export function ContactBento({ index = "08" }: { index?: string }) {
  return (
    <section id="contact" data-pill="none" aria-labelledby="contact-title" className="bg-paper py-[var(--section-y)] text-ink">
      <div className="wrap grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
          <div className="pb-6">
            <SectionLabel index={index} tone="light">
              {contactCopy.eyebrow}
            </SectionLabel>
            <RevealLines
              id="contact-title"
              className="mt-8 font-display text-[clamp(2.6rem,5.6vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.055em]"
              lines={[contactCopy.title[0], <span key="b" className="text-leaf-deep">{contactCopy.title[1]}</span>]}
            />
            <Reveal delay={0.15}>
              <p className="pretty mt-6 max-w-sm leading-relaxed text-ink/70">{contactCopy.intro}</p>
            </Reveal>
          </div>

          <Reveal className="rounded-[1.5rem] bg-leaf p-7 md:p-8">
            <Clock className="h-7 w-7" aria-hidden />
            <p className="mt-10 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Within a few hours
            </p>
            <p className="mt-3 text-sm text-ink/75">{contactCopy.guarantee}</p>
          </Reveal>

          <Reveal className="rounded-[1.5rem] bg-ink p-7 text-fog md:p-8">
            <DirectChannels tone="dark" />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="rounded-[1.75rem] bg-fog p-6 shadow-[0_2rem_4rem_-2.5rem_rgb(0_0_0/0.35)] sm:p-10 lg:col-span-7">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
