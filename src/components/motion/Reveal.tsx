"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
};

/** Fades and lifts content into place when it enters the viewport. */
export function Reveal({ delay = 0, y = 28, as = "div", children, ...rest }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

type LinesProps = {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** "mount" animates immediately (hero); "view" waits for scroll. */
  trigger?: "mount" | "view";
  as?: "h1" | "h2" | "h3" | "p" | "div";
  id?: string;
};

/**
 * Masked line-by-line reveal for editorial headings. Each line slides up from
 * behind an overflow mask. Line breaks are explicit, so headings break exactly
 * where the design intends.
 */
export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  trigger = "view",
  as = "h2",
  id,
}: LinesProps) {
  const Tag = as;
  const animateProps =
    trigger === "mount"
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className} id={id}>
      <motion.span
        className="block"
        initial="hidden"
        {...animateProps}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {lines.map((line, i) => (
          <span key={i} className="-mb-[0.24em] block overflow-hidden pb-[0.24em]">
            <motion.span
              className={`block ${lineClassName ?? ""}`}
              variants={{
                hidden: { y: "140%" },
                show: { y: "0%", transition: { duration: 1.1, ease } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
