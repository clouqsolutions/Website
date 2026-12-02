import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, projects, statusLabel } from "@/data/projects";
import { ProductPreview } from "@/components/work/ProductPreview";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return {
    title: `${p.name} — Case study`,
    description: `${p.description} An independent ${p.category.toLowerCase()} project by ${site.name}.`,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { url: `/work/${p.slug}`, title: `${p.name} — ${site.name}` },
  };
}

/**
 * All case studies are prerendered via generateStaticParams; params are read
 * in a blocking render. Unknown slugs show the 404 page with `noindex`
 * (served as HTTP 200 because of the route's partial-prerender shell).
 */
export const instant = false;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      {/* Header */}
      <section className="bg-paper pt-32 text-ink md:pt-40">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link href="/work" className="t-label text-mute-dark transition-colors hover:text-ink">
              ← All work
            </Link>
            <span aria-hidden className="h-px w-6 bg-line" />
            <span className="t-label rounded-full bg-olive px-3 py-2 text-[0.62rem] text-ink">{statusLabel[p.status]}</span>
          </Reveal>
          <RevealLines as="h1" trigger="mount" delay={0.1} className="t-mega mt-8" lines={[p.name]} />
          <div className="mt-10 grid gap-10 border-t border-line-dark pt-8 md:mt-14 md:grid-cols-12">
            <Reveal delay={0.3} className="md:col-span-6">
              <p className="t-lead pretty text-ink/75">{p.description}</p>
            </Reveal>
            <Reveal delay={0.4} className="md:col-span-5 md:col-start-8">
              <dl className="grid grid-cols-2 gap-6 text-sm">
                <Meta k="Category" v={p.category} />
                <Meta k="Type" v="Independent product" />
                <Meta k="Status" v={p.status === "live" ? "Live" : "In development"} />
                <Meta k="Built by" v={site.name} />
              </dl>
            </Reveal>
          </div>
        </div>
        <div className="wrap mt-16 md:mt-24">
          <Reveal y={60}>
            <div className="rounded-t-[1.75rem] bg-moss-2 px-4 pt-6 sm:px-10 sm:pt-10 md:px-20 md:pt-16">
              <ProductPreview slug={p.slug} className="mx-auto max-w-5xl" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="bg-paper text-ink">
        <div className="wrap section-y space-y-24 md:space-y-36">
          <Block index="01" label="The problem">
            <p className="t-h3 balance font-medium leading-snug">{p.problem}</p>
          </Block>

          <Block index="02" label="Proposed features">
            <ul className="grid gap-px overflow-hidden rounded-2xl bg-line-dark sm:grid-cols-2">
              {p.features.map((f, i) => (
                <li key={f} className="flex items-baseline gap-4 bg-paper p-6">
                  <span className="t-label text-olive-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-medium tracking-[-0.01em]">{f}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block index="03" label="Our approach">
            <ol className="space-y-6">
              {p.approach.map((a, i) => (
                <Reveal as="li" key={i} delay={i * 0.05} className="grid grid-cols-[2.5rem_1fr] border-t border-line-dark pt-6">
                  <span className="t-label pt-1.5 text-mute-dark">{String.fromCharCode(97 + i)}.</span>
                  <p className="pretty text-[1.1rem] leading-relaxed">{a}</p>
                </Reveal>
              ))}
            </ol>
          </Block>

          <Block index="04" label="Planned stack">
            <dl className="divide-y divide-line-dark border-y border-line-dark">
              {p.stack.map((s) => (
                <div key={s.layer} className="grid gap-2 py-5 sm:grid-cols-3">
                  <dt className="t-label pt-1 text-mute-dark">{s.layer}</dt>
                  <dd className="font-medium sm:col-span-2">{s.tools}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-mute-dark">Stack choices are proposed and may change as the build progresses.</p>
          </Block>

          <Block index="05" label="Status & what's next">
            <p className="pretty text-[1.1rem] leading-relaxed">{p.next}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <LinkSlot label="Live demo" href={p.links.demo} />
              <LinkSlot label="Source code" href={p.links.repo} />
            </div>
          </Block>
        </div>
      </section>

      {/* Next project */}
      <section aria-label="Next project" className="bg-charcoal text-fog">
        <Link href={`/work/${next.slug}`} className="group block">
          <div className="wrap flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28">
            <div>
              <p className="t-label text-mute">Next project</p>
              <p className="t-mega mt-6 transition-colors duration-500 group-hover:text-olive">{next.name}</p>
            </div>
            <span
              aria-hidden
              className="flex h-16 w-16 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-olive group-hover:bg-olive group-hover:text-ink"
            >
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </div>
        </Link>
      </section>

      <FinalCta title={["Want something", "like this built?"]} />
    </>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="t-label text-mute-dark">{k}</dt>
      <dd className="mt-2 text-ink/85">{v}</dd>
    </div>
  );
}

function Block({ index, label, children }: { index: string; label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-32">
          <SectionLabel index={index} tone="light">
            {label}
          </SectionLabel>
        </div>
      </div>
      <Reveal className="lg:col-span-8 lg:col-start-5">{children}</Reveal>
    </div>
  );
}

function LinkSlot({ label, href }: { label: string; href: string | null }) {
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full bg-ink px-5 py-3 text-fog transition-colors hover:bg-ink-3"
    >
      {label} ↗
    </a>
  ) : (
    <span className="rounded-full border border-dashed border-line-dark px-5 py-3 text-mute-dark">
      {label} — available at launch
    </span>
  );
}
