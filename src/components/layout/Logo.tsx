import Image from "next/image";

/**
 * Official Clouq Solutions logo (/public/brand/clouq-logo.png), with the
 * "ClouQ" wordmark beside it. Header and footer both use this component,
 * so it is the only place to change.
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
      <Image
        src="/brand/clouq-logo.png"
        alt={withText ? "" : "Clouq Solutions"}
        width={200}
        height={200}
        priority
        className="h-10 w-10 shrink-0 rounded-full"
      />
      {withText && (
        <span className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.05em]">
          Clou<span style={{ color: accent }}>Q</span>
        </span>
      )}
    </span>
  );
}
