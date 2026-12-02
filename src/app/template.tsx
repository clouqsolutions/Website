/**
 * Route transition: a leaf curtain lifts off each newly entered page while the
 * content settles in. Pure CSS (see `.cq-curtain` / `.cq-enter` in globals.css).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="cq-curtain pointer-events-none fixed inset-0 z-[70] bg-charcoal" />
      <div className="cq-enter">{children}</div>
    </>
  );
}
