"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CornerDownLeft, FileSearch, Sparkles } from "lucide-react";
import { Fragment, useEffect, useMemo, useState } from "react";
import type { Doc } from "@/lib/search-index";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./ui";

const STOP = new Set(
  "a an and are as at be by can did do does for from has have her hers how i in is it its me my of on or she that the their them they this to was what when where which who why with you your about any ever there been project projects use used uses using built build builds work worked works done make made kind type preksha anything something".split(
    " ",
  ),
);

/** tiny stemmer + synonyms, enough for recruiter-style questions */
const SYN: Record<string, string[]> = {
  llm: ["llm", "gemini", "claude", "gpt", "groq", "openai"],
  agent: ["agent", "agentic", "tool-calling", "function-calling", "mcp"],
  guardrail: ["guardrail", "guard", "approve", "approval", "human-in-the-loop", "checkpoint", "verify", "verified", "block", "trust", "safety", "safe"],
  rag: ["rag", "retrieval", "search", "embedding", "rerank"],
  eval: ["eval", "evaluation", "benchmark", "ndcg", "f1", "ablation", "metric"],
  team: ["team", "teamwork", "co-built", "collaboration", "collaborate", "lead", "led"],
  deploy: ["deploy", "deployed", "live", "demo", "production", "ship", "shipped", "pypi", "published"],
  security: ["security", "scam", "cybersecurity", "privacy", "pii", "acl", "guard"],
  hackathon: ["hackathon", "jam", "challenge"],
  ml: ["machine", "learning", "pytorch", "tensorflow", "scikit", "model", "classifier"],
  cert: ["certification", "certificate", "badge"],
  fde: ["customer", "forward", "deployed", "pilot", "client"],
};

function stem(w: string) {
  return w
    .replace(/(ing|ed|es|s)$/i, "")
    .replace(/ation$/, "")
    .slice(0, 12);
}
function tokens(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9+#@.\- ]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[.\-]+|[.\-]+$/g, ""))
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}
/** query terms with weights: words you typed count fully, related words count half */
function expand(q: string[]) {
  const out = new Map<string, number>(q.map((t) => [t, 1]));
  for (const t of q)
    for (const [k, vals] of Object.entries(SYN)) {
      const all = [k, ...vals].map(stem);
      if (all.includes(t)) all.forEach((v) => out.set(v, Math.max(out.get(v) ?? 0, 0.5)));
    }
  return [...out.entries()];
}

type Hit = { doc: Doc; score: number; terms: string[] };

function useBM25(docs: Doc[]) {
  return useMemo(() => {
    const toks = docs.map((d) => tokens(`${d.title} ${d.title} ${d.text}`));
    const avg = toks.reduce((s, t) => s + t.length, 0) / toks.length;
    const df = new Map<string, number>();
    toks.forEach((t) => new Set(t).forEach((w) => df.set(w, (df.get(w) ?? 0) + 1)));
    const N = docs.length;
    const k1 = 1.4,
      b = 0.7;
    return (query: string): Hit[] => {
      const q = expand(tokens(query));
      if (!q.length) return [];
      const hits: Hit[] = [];
      toks.forEach((t, i) => {
        const tf = new Map<string, number>();
        t.forEach((w) => tf.set(w, (tf.get(w) ?? 0) + 1));
        let score = 0;
        const matched: string[] = [];
        for (const [term, weight] of q) {
          const f = tf.get(term);
          if (!f) continue;
          const n = df.get(term) ?? 0;
          const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
          score += weight * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * t.length) / avg)));
          matched.push(term);
        }
        // prefer concrete evidence (projects, jobs, awards) over keyword lists
        if (docs[i].kind === "Skills" || docs[i].kind === "About") score *= 0.6;
        score *= docs[i].boost ?? 1;
        if (score > 0) hits.push({ doc: docs[i], score, terms: matched });
      });
      hits.sort((a, b2) => b2.score - a.score);
      // keep one passage per source, so the answer covers several projects
      const seen = new Set<string>();
      return hits.filter((h) => (seen.has(h.doc.href + h.doc.title) ? false : (seen.add(h.doc.href + h.doc.title), true))).slice(0, 5);
    };
  }, [docs]);
}

const norm = (w: string) => stem(w.toLowerCase().replace(/[^a-z0-9+#@.\-]/g, "").replace(/^[.\-]+|[.\-]+$/g, ""));

/** the part of a long passage around its first matching word */
function snippet(text: string, terms: string[], maxWords = 48) {
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  const first = Math.max(0, words.findIndex((w) => terms.includes(norm(w))));
  const start = Math.max(0, Math.min(first - 10, words.length - maxWords));
  return `${start > 0 ? "… " : ""}${words.slice(start, start + maxWords).join(" ")}${start + maxWords < words.length ? " …" : ""}`;
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  const parts = text.split(/(\s+)/);
  return (
    <>
      {parts.map((w, i) => {
        const hit = terms.includes(norm(w));
        return hit ? (
          <mark key={i} className="rounded bg-[color-mix(in_srgb,var(--a2)_28%,transparent)] px-0.5 text-fg">
            {w}
          </mark>
        ) : (
          <Fragment key={i}>{w}</Fragment>
        );
      })}
    </>
  );
}

const SUGGESTED = [
  "Has she built RAG with real evaluation?",
  "Which projects use AI agents?",
  "How does she handle AI safety and guardrails?",
  "What has she deployed live?",
  "Has she worked with customers or clients?",
  "Which AI certifications does she have?",
];

export function AskPortfolio({ docs }: { docs: Doc[] }) {
  const search = useBM25(docs);
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const hits = useMemo(() => (asked ? search(asked) : []), [asked, search]);
  const max = hits[0]?.score ?? 1;
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") (window as unknown as { __ask: typeof search }).__ask = search;
  }, [search]);

  const ask = (text: string) => {
    setQ(text);
    setAsked(text);
  };

  return (
    <Section id="ask" className="!py-20">
      <SectionHeading
        index="03"
        eyebrow="Ask my portfolio"
        title="Recruiter question?"
        accent="Ask it."
        sub={`A small retrieval engine over everything on this site (${docs.length} passages, BM25 ranking, runs in your browser). No LLM, so it only shows what's actually here, with a link to the source.`}
      />
      <Reveal>
        <div className="card relative overflow-hidden p-4 sm:p-6">
          <div aria-hidden className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full opacity-30 blur-3xl" style={{ background: "var(--grad)" }} />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAsked(q);
            }}
            className="relative flex items-center gap-3 rounded-2xl border border-line-strong bg-bg-2 px-4 py-3 focus-within:border-a2"
          >
            <Sparkles size={18} className="shrink-0 text-a2" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. Has she shipped anything with evaluation metrics?"
              className="w-full bg-transparent text-base text-fg outline-none placeholder:text-muted"
              aria-label="Ask a question about Preksha's work"
            />
            <button type="submit" className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-fg px-3.5 py-2 text-sm font-medium text-bg">
              Ask <CornerDownLeft size={14} />
            </button>
          </form>

          <div className="relative mt-4 flex flex-wrap gap-2">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => ask(s)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  asked === s ? "border-a2 text-fg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg",
                )}
              >
                {s}
              </button>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {asked && (
              <motion.div
                key={asked}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, position: "absolute" }}
                transition={{ duration: 0.25 }}
                className="relative mt-6"
              >
                {hits.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-line px-5 py-8 text-center text-sm text-muted">
                    Nothing on this site matches that. Try other words, or{" "}
                    <a href="#contact" className="text-fg underline underline-offset-4">
                      ask me directly
                    </a>
                    .
                  </p>
                ) : (
                  <>
                    <p className="mb-3 flex items-center gap-2 text-xs text-muted">
                      <FileSearch size={14} /> {hits.length} sources found for “{asked}”
                    </p>
                    <ol className="grid gap-3 md:grid-cols-2">
                      {hits.map((h, i) => (
                        <motion.li
                          key={h.doc.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className={cn(i === 0 && "md:col-span-2")}
                        >
                          <Link
                            href={h.doc.href}
                            className="group flex h-full flex-col gap-2 rounded-2xl border border-line bg-bg-2/70 p-4 transition-colors hover:border-line-strong"
                          >
                            <div className="flex items-center gap-2 text-xs">
                              <span className="grid size-5 place-items-center rounded-md bg-surface-2 font-mono text-[10px] text-fg">{i + 1}</span>
                              <span className="text-muted">{h.doc.kind}</span>
                              <span className="font-medium text-fg">{h.doc.title}</span>
                              <span className="ml-auto flex items-center gap-2">
                                <span className="hidden h-1 w-16 overflow-hidden rounded-full bg-surface-2 sm:block" title="relevance">
                                  <span className="block h-full rounded-full" style={{ width: `${(h.score / max) * 100}%`, background: "var(--grad)" }} />
                                </span>
                                <ArrowUpRight size={14} className="text-muted transition-transform group-hover:rotate-45 group-hover:text-fg" />
                              </span>
                            </div>
                            <p className={cn("leading-relaxed text-fg-2", i === 0 ? "text-[15px]" : "line-clamp-5 text-sm")}>
                              <Highlight text={i === 0 ? h.doc.text : snippet(h.doc.text, h.terms)} terms={h.terms} />
                            </p>
                          </Link>
                        </motion.li>
                      ))}
                    </ol>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
