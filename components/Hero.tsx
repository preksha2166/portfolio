"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Profile } from "@/content/profile";
import type { Social } from "@/content/types";
import { BrandIcon } from "./BrandIcon";
import { NeuralCanvas } from "./NeuralCanvas";

type Chip = { value: string; label: string; title: string };

function LocalTime({ tz }: { tz: string }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(new Date()));
    f();
    const id = setInterval(f, 30_000);
    return () => clearInterval(id);
  }, [tz]);
  return <span suppressHydrationWarning>{t || "—"}</span>;
}

export function Hero({ profile, socials, chips }: { profile: Profile; socials: Social[]; chips: Chip[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((x) => (x + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, [profile.roles.length, reduce]);

  const heroSocials = socials.filter((s) => ["github", "linkedin", "medium", "kaggle", "leetcode", "x"].includes(s.platform));

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      {/* backdrops */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--a2)_22%,transparent),transparent)] blur-2xl" />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--a1)_18%,transparent),transparent)] blur-2xl" />
        <div className="absolute bottom-0 -left-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--a3)_14%,transparent),transparent)] blur-2xl" />
        <NeuralCanvas className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <motion.div style={{ opacity: fade }} className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          {profile.availability && (
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 text-xs text-fg-2 transition-colors hover:text-fg sm:text-sm"
            >
              <span className="relative grid size-5 place-items-center">
                <span className="animate-pulse-dot size-2 rounded-full bg-good" />
              </span>
              {profile.availability}
              <ArrowUpRight size={14} className="text-muted" />
            </motion.a>
          )}

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mb-4 font-mono text-sm text-muted"
          >
            Hi, I&apos;m <span className="text-fg">{profile.name}</span> 👋
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl xl:text-[5.2rem]"
          >
            I build AI products
            <br />
            people can <span className="font-serif font-normal italic grad-text pr-3">trust.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-7 flex h-9 items-center gap-3 text-lg sm:text-xl"
          >
            <span className="text-muted">Currently:</span>
            <span className="relative inline-flex h-9 min-w-[16ch] flex-1 items-center overflow-x-visible overflow-y-clip">
              <AnimatePresence mode="wait">
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute font-medium whitespace-nowrap text-fg"
                >
                  {profile.roles[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-[1.03]"
            >
              <Sparkles size={16} />
              See my work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="grad-border inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
              >
                <Download size={15} /> Resume
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {heroSocials.map((s) => (
              <a
                key={s.platform}
                href={s.href}
                target="_blank"
                rel="noopener"
                aria-label={s.label}
                title={`${s.label} · ${s.handle}`}
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
              >
                <BrandIcon name={s.platform} size={16} />
              </a>
            ))}
            <span className="ml-2 hidden items-center gap-1.5 text-sm text-muted sm:inline-flex">
              <MapPin size={14} /> {profile.location} · <LocalTime tz={profile.timezone} />
            </span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          style={{ y: reduce ? 0 : photoY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div aria-hidden className="absolute -inset-6 rounded-[44px] opacity-70 blur-3xl" style={{ background: "var(--grad)" }} />
          <div className="relative rounded-[36px] p-[1.5px]" style={{ background: "var(--grad)" }}>
            <div className="relative overflow-hidden rounded-[34px] bg-bg-2">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={960}
                height={1200}
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="aspect-[4/5] h-auto w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-lg font-semibold">{profile.name}</p>
                  <p className="text-sm text-white/75">MS AI · Northeastern University</p>
                </div>
                <span className="hidden rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] whitespace-nowrap backdrop-blur sm:block">
                  {profile.motto}
                </span>
              </div>
            </div>
          </div>

          {chips.slice(0, 3).map((c, k) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: k % 2 ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + k * 0.15, duration: 0.6 }}
              className={[
                "glass absolute hidden rounded-2xl px-4 py-3 shadow-[var(--shadow)] sm:block",
                k === 0 && "top-10 -left-6 xl:-left-14",
                k === 1 && "top-1/2 -right-4 xl:-right-10",
                k === 2 && "bottom-28 -left-8 xl:-left-16",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="animate-float" style={{ animationDelay: `${k * 1.2}s` }}>
                <p className="text-xl font-semibold tracking-tight grad-text">{c.value}</p>
                <p className="text-[11px] text-muted">
                  {c.label} · <span className="text-fg-2">{c.title}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase md:flex"
      >
        Scroll
        <span className="relative h-10 w-[1.5px] overflow-hidden rounded bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 rounded"
            style={{ background: "var(--grad)" }}
            animate={reduce ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </a>
    </section>
  );
}
