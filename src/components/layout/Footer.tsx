import Link from "next/link";
import { Logo } from "./Logo";
import { quickLinks, site, whatsapp } from "@/lib/site";
import { advancedBuilds, coreCapabilities, footerCopy } from "@/data/clouqs";
import { slug } from "@/lib/slug";
import { RevealLines, Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer data-pill="top" className="relative overflow-hidden bg-charcoal text-fog">
      {/* Closing call */}
      <div className="wrap flex flex-col items-center pb-20 pt-28 text-center md:pb-28 md:pt-40">
        <RevealLines
          as="p"
          className="font-display text-[clamp(3.5rem,13vw,12rem)] font-semibold leading-[0.9] tracking-[-0.06em]"
          lines={[
            <span key="talk">
              Let&rsquo;s <span className="text-leaf">Talk</span>
            </span>,
          ]}
        />
        <Reveal delay={0.2} className="mt-10">
          <Link
            href="/contact"
            className="inline-flex rounded-full border border-fog/50 px-7 py-3 text-[0.95rem] transition-colors duration-300 hover:border-leaf hover:bg-leaf hover:text-ink"
          >
            Contact Us
          </Link>
        </Reveal>
      </div>

      {/* clouqs.in footer content */}
      <div className="wrap">
        <div className="grid gap-10 border-t border-line py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label={`${site.name} — home`}>
              <Logo tone="dark" />
            </Link>
            <p className="pretty mt-5 max-w-xs text-[0.92rem] leading-relaxed text-mute">{footerCopy.blurb}</p>
          </div>
          <Col title="Core Capabilities" className="lg:col-span-2">
            {coreCapabilities.map((c) => (
              <FooterLink key={c} href={`/services#${slug(c)}`}>
                {c}
              </FooterLink>
            ))}
          </Col>
          <Col title="Advanced Builds" className="lg:col-span-2">
            {advancedBuilds.map((c) => (
              <FooterLink key={c} href={`/services#${slug(c)}`}>
                {c}
              </FooterLink>
            ))}
          </Col>
          <Col title="Quick Links" className="lg:col-span-2">
            {quickLinks.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </Col>
          <Col title="Contact Channels" className="lg:col-span-2">
            <li>
              <a href={`mailto:${site.email}`} className="break-all text-fog/75 transition-colors hover:text-leaf">
                {site.email}
              </a>
            </li>
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="text-fog/75 transition-colors hover:text-leaf">
                  {p.display}
                </a>{" "}
                <a href={whatsapp(p.tel)} target="_blank" rel="noopener noreferrer" className="text-xs text-mute hover:text-leaf">
                  WhatsApp
                </a>
              </li>
            ))}
            <li className="pt-1 text-mute">{footerCopy.office}</li>
          </Col>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <p>Design. Engineering. Scaling.</p>
        </div>
      </div>
    </footer>
  );
}

/** Cached so the year can be read during prerendering (Cache Components). */
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function Col({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="t-label mb-4 text-mute">{title}</p>
      <ul className="space-y-2 text-[0.92rem]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-fog/75 transition-colors hover:text-leaf">
        {children}
      </Link>
    </li>
  );
}
