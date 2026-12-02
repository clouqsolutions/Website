import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "solid" | "outline" | "ghost" | "dark";

const styles: Record<Variant, string> = {
  solid: "bg-olive text-ink hover:bg-leaf",
  outline: "border border-line text-fog hover:border-leaf hover:text-leaf",
  ghost: "text-fog px-0! hover:text-olive",
  dark: "bg-ink text-fog hover:bg-ink-3",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

/**
 * Primary call-to-action link. The arrow slides out and a copy slides in on
 * hover, giving the button a sense of direction.
 */
export function ArrowLink({ href, children, variant = "solid", className = "", external }: Props) {
  const cls = `group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
        <ArrowUpRight className="absolute h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-4 group-hover:-translate-y-4" />
        <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </>
  );
  const isExternal = external || href.startsWith("mailto:") || href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
