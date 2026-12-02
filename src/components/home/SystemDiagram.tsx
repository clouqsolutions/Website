"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

/**
 * Abstract architecture diagram: services as nodes, data flowing between them
 * as light pulses. It represents how Clouq thinks — products as connected,
 * engineered systems.
 */
type Node = { id: string; x: number; y: number; label: string; w?: number; accent?: boolean };

const nodes: Node[] = [
  { id: "web", x: 70, y: 110, label: "web.app" },
  { id: "mobile", x: 70, y: 300, label: "mobile" },
  { id: "api", x: 290, y: 205, label: "api.gateway", w: 108, accent: true },
  { id: "auth", x: 500, y: 90, label: "auth" },
  { id: "ai", x: 520, y: 300, label: "ai.engine", w: 88 },
  { id: "queue", x: 160, y: 470, label: "queue" },
  { id: "db", x: 410, y: 470, label: "postgres", w: 80 },
];

const edges: { d: string; dur: number; delay: number }[] = [
  { d: "M102 110 H190 V205 H236", dur: 3.6, delay: 0 },
  { d: "M102 300 H190 V205 H236", dur: 4.2, delay: 1.1 },
  { d: "M344 205 H420 V90 H468", dur: 3.2, delay: 0.5 },
  { d: "M344 205 H420 V300 H476", dur: 3.8, delay: 1.8 },
  { d: "M290 219 V380 H160 V456", dur: 4.6, delay: 0.9 },
  { d: "M290 219 V380 H410 V456", dur: 4, delay: 2.4 },
  { d: "M520 314 V400 H410 V456", dur: 5, delay: 3 },
  { d: "M192 470 H370", dur: 3.4, delay: 1.5 },
];

export function SystemDiagram({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const rotateX = useTransform(sy, [-1, 1], [6, -6]);
  const rotateY = useTransform(sx, [-1, 1], [-8, 8]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  return (
    <motion.div className={className} style={{ rotateX, rotateY, transformPerspective: 1200 }} aria-hidden>
      <svg viewBox="0 0 600 560" className="h-full w-full overflow-visible" fill="none">
        <defs>
          <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--color-fog)" opacity="0.09" />
          </pattern>
        </defs>
        <rect x="-40" y="-40" width="680" height="640" fill="url(#dots)" />

        {/* frame marks */}
        {[
          [-20, -20],
          [620, -20],
          [-20, 580],
          [620, 580],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x - 8} ${y} H${x + 8} M${x} ${y - 8} V${y + 8}`}
            stroke="var(--color-mute)"
            strokeOpacity="0.4"
          />
        ))}

        {edges.map((e, i) => (
          <g key={i}>
            <motion.path
              d={e.d}
              stroke="var(--color-olive-deep)"
              strokeOpacity="0.55"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.6 + i * 0.08, ease: [0.65, 0, 0.35, 1] }}
            />
            <path
              d={e.d}
              pathLength={100}
              stroke="var(--color-leaf)"
              strokeWidth="2"
              strokeLinecap="round"
              className="pulse"
              style={{ "--pulse-duration": `${e.dur}s`, "--pulse-delay": `${e.delay + 2}s` } as React.CSSProperties}
            />
          </g>
        ))}

        {nodes.map((n, i) => {
          const w = n.w ?? 64;
          return (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
            >
              <rect
                x={n.x - w / 2}
                y={n.y - 14}
                width={w}
                height={28}
                rx={3}
                fill={n.accent ? "var(--color-olive)" : "var(--color-ink-2)"}
                stroke={n.accent ? "var(--color-olive)" : "var(--color-mute)"}
                strokeOpacity={n.accent ? 1 : 0.35}
              />
              <circle
                cx={n.x - w / 2 + 10}
                cy={n.y}
                r={2.5}
                fill={n.accent ? "var(--color-ink)" : "var(--color-olive)"}
                className={n.accent ? undefined : "blink"}
                style={{ animationDelay: `${i * 0.37}s` }}
              />
              <text
                x={n.x - w / 2 + 19}
                y={n.y + 3.5}
                fontFamily="var(--font-geist-mono)"
                fontSize="10"
                letterSpacing="0.04em"
                fill={n.accent ? "var(--color-ink)" : "var(--color-fog)"}
              >
                {n.label}
              </text>
            </motion.g>
          );
        })}

        {/* status readout */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}>
          <text x="440" y="545" fontFamily="var(--font-geist-mono)" fontSize="9" fill="var(--color-mute)" letterSpacing="0.12em">
            SYSTEM · ONLINE
          </text>
          <rect x="426" y="538" width="6" height="6" fill="var(--color-leaf)" className="blink" />
        </motion.g>
      </svg>
    </motion.div>
  );
}
