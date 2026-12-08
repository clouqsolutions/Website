import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * "What clients say" — quote cards from src/data/testimonials.ts.
 * Renders nothing until real testimonials are added there.
 */
export function Testimonials({ index = "07" }: { index?: string }) {
  if (!testimonials.length) return null;
  const [lead, ...rest] = testimonials;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-mist text-ink">
      <div className="wrap section-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index={index} tone="light">
              Testimonials
            </SectionLabel>
            <RevealLines
              id="testimonials-title"
              className="mt-8 font-display text-[clamp(2.6rem,6.4vw,6rem)] font-semibold leading-[0.98] tracking-[-0.055em]"
              lines={["What our clients", <span key="b" className="text-leaf-deep">say about us</span>]}
            />
          </div>
        </div>

        {/* Lead quote */}
        <Reveal className="mt-14 md:mt-20">
          <figure className="relative overflow-hidden rounded-[1.75rem] bg-charcoal p-8 text-fog md:rounded-[2rem] md:p-14">
            <span aria-hidden className="absolute -top-6 right-8 font-display text-[12rem] leading-none text-leaf/15 md:text-[16rem]">
              &ldquo;
            </span>
            <Rating value={lead.rating} />
            <blockquote className="relative mt-6 max-w-4xl font-display text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-[1.2] tracking-[-0.03em]">
              &ldquo;{lead.quote}&rdquo;
            </blockquote>
            <Caption t={lead} dark />
          </figure>
        </Reveal>

        {rest.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((t, i) => (
              <Reveal key={`${t.name}-${i}`} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col justify-between rounded-[1.5rem] bg-white p-7 shadow-[0_1.5rem_3rem_-1.5rem_rgb(12_38_34/0.2)] ring-1 ring-ink/10 md:p-8">
                  <div>
                    <Rating value={t.rating} />
                    <blockquote className="pretty mt-5 text-[1.05rem] leading-relaxed text-ink/85">&ldquo;{t.quote}&rdquo;</blockquote>
                  </div>
                  <Caption t={t} />
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Rating({ value }: { value?: number }) {
  if (!value) return null;
  return (
    <p className="flex gap-1" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={`h-4 w-4 ${i < value ? "fill-[#C9B458] text-[#C9B458]" : "text-current opacity-20"}`} />
      ))}
    </p>
  );
}

function Caption({ t, dark = false }: { t: (typeof testimonials)[number]; dark?: boolean }) {
  const initials = t.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <figcaption className="relative mt-8 flex items-center gap-4">
      <span
        aria-hidden
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold ${
          dark ? "bg-leaf text-ink" : "bg-moss-2 text-fog"
        }`}
      >
        {initials}
      </span>
      <span>
        <span className="block font-semibold">{t.name}</span>
        <span className={`block text-sm ${dark ? "text-mute" : "text-mute-dark"}`}>
          {t.role}, {t.company}
          {t.location ? ` · ${t.location}` : ""}
        </span>
      </span>
    </figcaption>
  );
}
