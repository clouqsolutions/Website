/** Small mono label used to open sections: "02 — Capabilities". */
export function SectionLabel({
  index,
  children,
  tone = "dark",
  className = "",
}: {
  index?: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const muted = tone === "dark" ? "text-mute" : "text-mute-dark";
  return (
    <p className={`t-label flex items-center gap-3 ${muted} ${className}`}>
      <span aria-hidden className="h-1.5 w-1.5 bg-leaf" />
      {index && <span className={tone === "dark" ? "text-fog" : "text-ink"}>{index}</span>}
      {index && <span aria-hidden className="h-px w-6 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}
