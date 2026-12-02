import { ArrowLink } from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-paper pt-32 text-ink">
      <div className="wrap">
        <p className="t-label text-mute-dark">Error 404</p>
        <h1 className="t-display mt-8">
          This page isn&rsquo;t
          <br />
          <span className="text-leaf-deep">part of the build.</span>
        </h1>
        <div className="mt-12 flex flex-wrap gap-3">
          <ArrowLink href="/" variant="dark">Back to home</ArrowLink>
          <ArrowLink href="/#contact" variant="dark">
            Get a Free Consultation
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
