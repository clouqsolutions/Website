"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Logo } from "./Logo";
import { useMenu } from "./MenuContext";
import { useLenis } from "@/components/motion/SmoothScroll";
import { nav, quickLinks, site } from "@/lib/site";
import { contactCopy, hero } from "@/data/clouqs";

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Top bar that scrolls away with the page, plus a "Menu" pill that stays
 * pinned top-right once you leave the top (always visible on small screens).
 */
export function Header() {
  const pathname = usePathname();
  const { open, setOpen } = useMenu();
  const lenis = useLenis();
  const [pastTop, setPastTop] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setPastTop(y > 140));
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const showPill = pastTop || open || compact;

  // Close on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis, setOpen]);

  return (
    <>
      {/* Top bar — sits on the page, scrolls away */}
      <header className="absolute inset-x-0 top-0 z-40 text-ink">
        <div className="wrap flex h-20 items-center justify-between md:h-24">
          <Link href="/" aria-label={`${site.name} — home`}>
            <Logo />
          </Link>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[0.92rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group relative py-2 text-ink/75 transition-colors hover:text-ink">
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-leaf transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/#contact" className="group hidden items-center gap-3 text-[0.92rem] font-medium lg:flex">
            <Orb />
            <span className="relative">
              Build Product
              <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-500 group-hover:scale-x-100" />
            </span>
          </Link>
        </div>
      </header>

      {/* Pinned Menu pill */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-menu"
        initial={false}
        animate={{ opacity: showPill ? 1 : 0, y: showPill ? 0 : -12 }}
        transition={{ duration: 0.4 }}
        className={`fixed right-4 top-4 z-[60] flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-5 text-sm font-medium shadow-[0_0.5rem_1.5rem_-0.5rem_rgb(0_0_0/0.35)] backdrop-blur transition-colors md:right-8 md:top-6 ${
          open ? "border-line bg-ink-2 text-fog" : "border-ink/10 bg-fog/95 text-ink"
        } ${showPill ? "" : "pointer-events-none"}`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-ink">
          {open ? <X className="h-4 w-4" aria-hidden /> : <span className="h-2 w-2 rounded-full bg-ink" />}
        </span>
        {open ? "Close" : "Menu"}
      </motion.button>

      <AnimatePresence>{open && <MenuOverlay onNavigate={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

export function Orb({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-block shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#d5ebe4,var(--color-leaf)_45%,var(--color-leaf-deep))] shadow-[0_0_1.2rem_rgb(130_197_179/0.55)] transition-transform duration-500 group-hover:scale-110 ${className}`}
    />
  );
}

function MenuOverlay({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto bg-charcoal text-fog"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="wrap flex min-h-full flex-col pb-8 pt-24 md:pt-28">
        <div className="grid flex-1 gap-12 lg:grid-cols-12">
          <nav aria-label="Menu" className="lg:col-span-5">
            <ul>
              {quickLinks.map((l, i) => (
                <li key={l.href} className="-mb-[0.2em] overflow-hidden pb-[0.2em]">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      className="group flex items-baseline gap-4 py-1.5 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-fog/90 transition-colors hover:text-leaf"
                    >
                      <span className="t-label text-mute group-hover:text-leaf">{String(i + 1).padStart(2, "0")}</span>
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="t-label text-mute">{contactCopy.eyebrow}</p>
                <p className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">
                  {contactCopy.title.join(" ")}
                </p>
                <a href={`mailto:${site.email}`} className="mt-5 block break-all text-fog underline decoration-leaf underline-offset-4">
                  {site.email}
                </a>
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="mt-1 block text-mute hover:text-fog">
                    {p.display}
                  </a>
                ))}
              </div>
              <Link
                href="/#contact"
                onClick={onNavigate}
                className="group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-leaf p-6 text-ink"
              >
                <ArrowUpRight className="h-6 w-6 self-end transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                <span className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">{hero.primary.label}</span>
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-line pt-8">
              {hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-sm text-mute">{s.label}</dt>
                  <dd className="font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-mute">
          <p>© {site.name}</p>
          <Link href="/contact" onClick={onNavigate} className="rounded-full border border-fog/40 px-5 py-2 text-fog hover:border-leaf hover:text-leaf">
            Contact Us
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
