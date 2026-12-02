import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { WorkIndex } from "@/components/work/WorkIndex";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Independent products designed and engineered by ClouQ Solutions — FlowPilot, Cartly and DocuMind — showing how we approach SaaS, e-commerce and AI applications.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: `Work — ${site.name}` },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Work"
        lines={["Products we're", <span key="b" className="text-leaf-deep">building in the open.</span>]}
        intro="Our portfolio starts with products we design and engineer ourselves. Each one explores a different kind of software — SaaS, commerce and AI — and each case study grows as the product does."
        aside={
          <div className="rounded-2xl border border-line-dark p-5 text-sm leading-relaxed text-mute-dark">
            <p className="t-label mb-3 text-leaf-deep">A note on honesty</p>
            These are independent projects, not client work. Previews show planned interfaces and are marked as
            concepts until the products are live.
          </div>
        }
      />
      <section aria-label="Projects" className="bg-sage text-ink">
        <div className="wrap section-y">
          <Reveal>
            <WorkIndex />
          </Reveal>
        </div>
      </section>
      <FinalCta title={["Your product", "could be next."]} />
    </>
  );
}
