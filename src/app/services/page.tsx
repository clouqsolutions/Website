import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Capabilities } from "@/components/home/Capabilities";
import { BundlesCarousel } from "@/components/sections/BundlesCarousel";
import { FinalCta } from "@/components/home/FinalCta";
import { bundlesIntro, coreCapabilities, advancedBuilds } from "@/data/clouqs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "UI/UX design, website and full stack development, cloud, GBP optimization, local SEO, e-commerce, SaaS, maintenance and branding — ClouQ Solutions' digital solution bundles.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: `Services — ${site.name}` },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        lines={["Design. Engineering.", <span key="b" className="text-leaf-deep">Scaling.</span>]}
        intro={bundlesIntro.intro}
        aside={
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="t-label text-mute-dark">Core Capabilities</dt>
              <dd className="mt-2 text-ink/80">{coreCapabilities.join(" · ")}</dd>
            </div>
            <div>
              <dt className="t-label text-mute-dark">Advanced Builds</dt>
              <dd className="mt-2 text-ink/80">{advancedBuilds.join(" · ")}</dd>
            </div>
          </dl>
        }
      />
      <Capabilities index="01" />
      <BundlesCarousel index="02" />
      <FinalCta title={["Not sure where", "to start?"]} body="Tell us what you're trying to achieve. We review every brief personally and get back to you within a few hours." />
    </>
  );
}
