"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, CornerDownLeft, Hash, Layers, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./BrandIcon";

export type PaletteItem = {
  group: "Sections" | "Projects" | "Profiles" | "Actions";
  label: string;
  hint?: string;
  href?: string;
  action?: "copy-email" | "toggle-theme";
  icon?: string;
  value?: string;
  /** extra search terms, not shown */
  keywords?: string;
};

export function CommandPalette({
  open,
  onClose,
  items,
  onToggleTheme,
}: {
  open: boolean;
  onClose: () => void;
  items: PaletteItem[];
  onToggleTheme: () => void;
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group} ${i.keywords ?? ""}`.toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset the palette each time it opens
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 30);
    }
  }, [open]);

  const run = (item: PaletteItem) => {
    if (item.action === "copy-email" && item.value) {
      navigator.clipboard?.writeText(item.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
      return;
    }
    if (item.action === "toggle-theme") {
      onToggleTheme();
      onClose();
      return;
    }
    if (!item.href) return;
    onClose();
    if (item.href.startsWith("http") || item.href.startsWith("mailto:")) window.open(item.href, "_blank", "noopener");
    else if (item.href.startsWith("#")) {
      if (window.location.pathname === "/") document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
      else router.push("/" + item.href);
    } else router.push(item.href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) {
      e.preventDefault();
      run(results[sel]);
    }
  };

  useEffect(() => {
    list.current?.querySelector(`[data-idx="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKey}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-line-strong bg-bg-2 shadow-[var(--shadow)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search size={18} className="text-muted" />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                placeholder="Search projects, sections, profiles…"
                className="flex-1 bg-transparent text-base text-fg outline-none placeholder:text-muted"
                aria-label="Search"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <div ref={list} className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && <p className="px-4 py-10 text-center text-sm text-muted">No results for “{q}”.</p>}
              {results.map((item, i) => {
                const header = i === 0 || results[i - 1].group !== item.group ? item.group : null;
                return (
                  <div key={`${item.group}-${item.label}`}>
                    {header && <p className="eyebrow px-3 pt-3 pb-1.5 text-[10px]">{header}</p>}
                    <button
                      data-idx={i}
                      onMouseMove={() => setSel(i)}
                      onClick={() => run(item)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        sel === i ? "bg-surface-2 text-fg" : "text-fg-2",
                      )}
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-line bg-surface text-muted">
                        {item.icon ? (
                          <BrandIcon name={item.icon} size={13} />
                        ) : item.group === "Projects" ? (
                          <Layers size={13} />
                        ) : item.group === "Actions" ? (
                          item.action === "copy-email" && copied ? <Check size={13} /> : <Sparkles size={13} />
                        ) : (
                          <Hash size={13} />
                        )}
                      </span>
                      <span className="flex-1 truncate">
                        {item.action === "copy-email" && copied ? "Copied to clipboard!" : item.label}
                        {item.hint && <span className="ml-2 text-muted">{item.hint}</span>}
                      </span>
                      {sel === i &&
                        (item.href?.startsWith("http") ? (
                          <ArrowUpRight size={14} className="text-muted" />
                        ) : (
                          <CornerDownLeft size={14} className="text-muted" />
                        ))}
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-2.5 text-[11px] text-muted">
              <span>↑ ↓ to navigate · Enter to open</span>
              <span className="font-mono">Ctrl / ⌘ K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
