import type { Metadata } from "next";
import { HeroCards } from "@/components/sections/HeroCards";
import { StatementCard } from "@/components/sections/StatementCard";
import { Showcase } from "@/components/sections/Showcase";
import { CapabilityScroller } from "@/components/sections/CapabilityScroller";
import { BundlesCarousel } from "@/components/sections/BundlesCarousel";
import { WhyGrid } from "@/components/sections/WhyGrid";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { StatsTunnel } from "@/components/sections/StatsTunnel";
import { ContactBento } from "@/components/sections/ContactBento";
import { Testimonials } from "@/components/sections/Testimonials";
import { testimonials } from "@/data/testimonials";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — We Build It Right, We Build It Fast` },
  alternates: { canonical: "/" },
};

/** Layout and motion follow docs/LAYOUT.md; all copy comes from src/data/clouqs.ts. */
export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phones.map((p) => p.tel),
    description: site.description,
    areaServed: ["IN", ...site.regions],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroCards />
      <StatementCard />
      <Showcase />
      <CapabilityScroller />
      <BundlesCarousel index="03" />
      <WhyGrid index="04" />
      <BeforeAfter index="05" />
      <StatsTunnel index="06" />
      <Testimonials index="07" />
      <ContactBento index={testimonials.length ? "08" : "07"} />
    </>
  );
}
