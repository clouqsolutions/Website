import Image from "next/image";
import { team, type TeamMember } from "@/data/content";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Team profiles. All values come from `team` in src/data/content.ts — every
 * bracketed value there is a placeholder awaiting real information.
 */
export function Team({ index = "06" }: { index?: string }) {
  return (
    <section aria-labelledby="team-title" className="bg-charcoal text-fog">
      <div className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index={index}>Team</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <RevealLines
              id="team-title"
              className="t-h1"
              lines={["The people behind", <span key="b" className="text-olive">the possibilities.</span>]}
            />
            <Reveal delay={0.15}>
              <p className="pretty mt-8 max-w-xl leading-relaxed text-mute">
                ClouQ is a focused two-person engineering team. Small by design: every project gets senior attention,
                and every conversation is with someone who builds.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {team.map((m, i) => (
            <Profile key={m.role} member={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Profile({ member: m, i }: { member: TeamMember; i: number }) {
  const flip = i % 2 === 1;
  const placeholder = m.name.startsWith("[");
  return (
    <article className="grid items-end gap-8 md:grid-cols-12 md:gap-10">
      <Reveal className={`md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-moss">
          {m.photo ? (
            <Image src={m.photo} alt={m.name} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-fog)_1px,transparent_1px),linear-gradient(90deg,var(--color-fog)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]"
              />
              <span className="t-label relative text-mute">Photograph — to be supplied</span>
              <span
                aria-hidden
                className="relative font-display text-[clamp(7rem,18vw,14rem)] font-semibold leading-none tracking-[-0.08em] text-leaf/30"
              >
                0{i + 1}
              </span>
            </div>
          )}
        </div>
      </Reveal>

      <div className={`md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
        <Reveal>
          <p className="t-label text-olive">{m.role}</p>
          <h3 className={`t-h1 mt-5 ${placeholder ? "text-fog/40" : ""}`}>{m.name}</h3>
          <p className="mt-3 text-mute">{m.designation}</p>
          <p className={`pretty mt-8 max-w-lg leading-relaxed ${placeholder ? "text-mute/70 italic" : "text-fog/85"}`}>
            {m.experience}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <p className="t-label mb-4 text-mute">Specialisations</p>
            <ul className="space-y-2 text-fog/80">
              {m.specialisations.map((s, k) => (
                <li key={k}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label mb-4 text-mute">Technology stack</p>
            <ul className="flex flex-wrap gap-2">
              {m.stack.map((s, k) => (
                <li key={k} className="rounded-full border border-line px-3 py-1.5 font-mono text-[0.7rem] text-mute">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex gap-6 text-sm">
          {[
            ["LinkedIn", m.linkedin],
            ["GitHub", m.github],
          ].map(([label, href]) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fog underline decoration-olive underline-offset-4"
              >
                {label}
              </a>
            ) : (
              <span key={label} className="text-mute/70">
                {label} <span className="text-xs">[link to be added]</span>
              </span>
            ),
          )}
        </Reveal>
      </div>
    </article>
  );
}
