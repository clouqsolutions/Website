/**
 * PLACEHOLDER LOGO.
 * Temporary typographic wordmark until the official Clouq logo files are
 * supplied. To swap: put the SVG in /public/brand/ and replace the markup
 * below with <Image src="/brand/clouq-logo.svg" ... />. Every page uses this
 * component, so it is the only place to change.
 */
export function Logo({
  className = "",
  withText = true,
  tone = "light",
}: {
  className?: string;
  withText?: boolean;
  /** Background the logo sits on: "light" uses deep teal, "dark" bright teal. */
  tone?: "light" | "dark";
}) {
  const accent = tone === "dark" ? "var(--color-leaf)" : "var(--color-leaf-deep)";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden className="h-7 w-7 shrink-0">
        <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" opacity="0.08" />
        <circle cx="15" cy="15" r="7.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path d="M19.5 19.5 25 25" stroke={accent} strokeWidth="2.6" strokeLinecap="square" />
      </svg>
      {withText && (
        <span className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.05em]">
          Clou<span style={{ color: accent }}>Q</span>
        </span>
      )}
    </span>
  );
}
