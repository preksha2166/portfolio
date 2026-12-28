"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./ui";

export type Stat = { value: number; suffix?: string; label: string; sub: string; live?: boolean };

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- show final value immediately
      setV(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} className="bg-bg">
            <div className="group relative h-full bg-surface p-6 transition-colors hover:bg-surface-2">
              <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="grad-text">
                  <Counter to={s.value} suffix={s.suffix} />
                </span>
              </p>
              <p className="mt-2 text-sm font-medium text-fg">{s.label}</p>
              <p className="mt-0.5 text-xs text-muted">{s.sub}</p>
              {s.live && (
                <span className="absolute top-4 right-4 flex items-center gap-1 font-mono text-[9px] tracking-wider text-good uppercase">
                  <span className="size-1.5 rounded-full bg-good" /> live
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
