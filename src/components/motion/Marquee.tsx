type MarqueeProps = {
  items: string[];
  className?: string;
  duration?: number;
  separator?: React.ReactNode;
  reverse?: boolean;
};

/** CSS-driven infinite marquee. Content is duplicated for a seamless loop. */
export function Marquee({ items, className = "", duration = 40, separator, reverse }: MarqueeProps) {
  const sep = separator ?? (
    <svg aria-hidden viewBox="0 0 20 20" className="mx-[0.45em] inline-block h-[0.38em] w-[0.38em] shrink-0 align-middle">
      <rect x="2" y="2" width="16" height="16" transform="rotate(45 10 10)" fill="currentColor" />
    </svg>
  );
  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span>{item}</span>
          {sep}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <span className="sr-only">{items.join(", ")}</span>
      <div
        aria-hidden
        className="marquee-track flex w-max"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : undefined,
          } as React.CSSProperties
        }
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
