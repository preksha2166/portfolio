"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import type { Social } from "@/content/types";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./BrandIcon";
import { Reveal, Section } from "./ui";

const TOPICS = ["Full-time role", "Internship / Co-op", "Freelance project", "Collaboration", "Just saying hi"];

export function Contact({ email, socials }: { email: string; socials: Social[] }) {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[1]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "", website: "" });

  const copy = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const mailto = () => {
    const subject = `${topic} — from ${form.name || "your portfolio"}`;
    const body = `${form.message}\n\n— ${form.name}${form.company ? `, ${form.company}` : ""}\n${form.email}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, topic }),
      });
      if (res.ok) {
        setState("sent");
        setForm({ name: "", email: "", company: "", message: "", website: "" });
        return;
      }
      if (res.status === 503) {
        // email service not configured: fall back to the visitor's mail app
        mailto();
        setState("idle");
        return;
      }
      setState("error");
    } catch {
      setState("error");
    }
  };

  const field =
    "w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-muted focus:border-a2";

  return (
    <Section id="contact" className="pb-16">
      <div className="relative overflow-hidden rounded-[36px] border border-line p-6 sm:p-10 lg:p-14">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0 opacity-50" />
          <div className="absolute -top-32 -left-20 size-[420px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--a1)_25%,transparent),transparent)] blur-2xl" />
          <div className="absolute -right-20 -bottom-32 size-[460px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--a3)_20%,transparent),transparent)] blur-2xl" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="grad-text font-semibold">10</span>
              <span className="h-px w-8 bg-line-strong" />
              Contact
            </p>
            <h2 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Let&apos;s build <span className="font-serif font-normal italic grad-text pr-2">something</span> people trust.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I&apos;m looking for AI Engineer, ML Engineer and Forward Deployed Engineer roles. If you&apos;re hiring, building
              something interesting, or just want to talk shop about RAG and agents, my inbox is open. I reply to every message.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-fg px-5 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-[1.03]"
              >
                <Mail size={16} /> {email}
              </a>
              <button
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3.5 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} className="text-good" /> : <Copy size={15} />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <p className="mt-10 mb-3 text-sm text-muted">Or find me on</p>
            <div className="flex flex-wrap gap-2">
              {socials
                .filter((s) => s.platform !== "email")
                .map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    title={s.handle}
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-2 pr-3.5 pl-2.5 text-sm text-fg-2 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-surface-2">
                      <BrandIcon name={s.platform} size={13} />
                    </span>
                    {s.label}
                    <ArrowUpRight size={13} className="text-muted transition-transform group-hover:rotate-45" />
                  </a>
                ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass relative rounded-[28px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {state === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center"
                  >
                    <span className="grid size-16 place-items-center rounded-full text-white" style={{ background: "var(--grad)" }}>
                      <Check size={28} />
                    </span>
                    <h3 className="text-2xl font-semibold">Message sent!</h3>
                    <p className="max-w-xs text-muted">Thanks for reaching out. I&apos;ll get back to you within a day or two.</p>
                    <button type="button" onClick={() => setState("idle")} className="mt-2 text-sm text-fg-2 underline underline-offset-4">
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                    <div>
                      <p className="mb-2.5 text-sm text-fg-2">What&apos;s this about?</p>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setTopic(t)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                              topic === t ? "border-transparent text-white" : "border-line text-fg-2 hover:border-line-strong",
                            )}
                            style={topic === t ? { background: "var(--grad)" } : undefined}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs text-muted">Your name *</span>
                        <input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Jane Doe" autoComplete="name" />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs text-muted">Email *</span>
                        <input required type="email" maxLength={200} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="jane@company.com" autoComplete="email" />
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-xs text-muted">Company / team</span>
                      <input maxLength={120} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={field} placeholder="Optional" autoComplete="organization" />
                    </label>
                    {/* honeypot: real people never see or fill this */}
                    <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" name="website" />
                    <label className="block">
                      <span className="mb-1.5 block text-xs text-muted">Message *</span>
                      <textarea
                        required
                        minLength={10}
                        maxLength={4000}
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={cn(field, "resize-none")}
                        placeholder="Tell me about the role, the team or the idea…"
                      />
                    </label>
                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-[1.01] disabled:opacity-60"
                    >
                      {state === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} className="transition-transform group-hover:translate-x-0.5" />}
                      {state === "sending" ? "Sending…" : "Send message"}
                    </button>
                    {state === "error" && (
                      <p className="text-center text-sm text-a1">
                        Something went wrong.{" "}
                        <button type="button" onClick={mailto} className="underline underline-offset-4">
                          Send it from your email app instead
                        </button>
                        .
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
