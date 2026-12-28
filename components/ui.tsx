"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 md:py-32", className)}>
      {children}
    </section>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  sub,
  right,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
  right?: ReactNode;
}) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="grad-text font-semibold">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {eyebrow}
        </p>
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
          {title}{" "}
          {accent && <span className="font-serif font-normal italic grad-text pr-2">{accent}</span>}
        </h2>
        {sub && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{sub}</p>}
      </div>
      {right}
    </Reveal>
  );
}

/** Adds the cursor-follow spotlight to any element with class "spotlight". */
export function onSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
