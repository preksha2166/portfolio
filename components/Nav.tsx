"use client";

import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CommandPalette, type PaletteItem } from "./CommandPalette";

export const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "ask", label: "Ask" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Journey" },
  { id: "certifications", label: "Certs" },
  { id: "activity", label: "Activity" },
  { id: "writing", label: "Writing" },
];

export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const t = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with the pre-paint theme script
    setTheme(t);
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
      setTheme(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(apply);
    else apply();
  };
  return { theme, toggle };
}

export function Nav({ items, initials, home = false }: { items: PaletteItem[]; initials: string; home?: boolean }) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const { theme, toggle } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.6) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!home) return () => window.removeEventListener("scroll", onScroll);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...NAV, { id: "achievements" }, { id: "contact" }].forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [home]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
        style={{ scaleX: progress, background: "var(--grad)" }}
      />
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
        <nav
          aria-label="Main"
          className={cn(
            "flex w-full max-w-5xl items-center justify-between gap-2 rounded-full px-2.5 py-2 transition-all duration-500",
            scrolled ? "glass shadow-[var(--shadow)]" : "border border-transparent",
          )}
        >
          <Link
            href={home ? "#top" : "/"}
            className="group flex items-center gap-2 rounded-full py-1 pr-3 pl-1"
            aria-label="Home"
          >
            <span className="grid size-9 place-items-center rounded-full bg-fg text-[13px] font-bold tracking-tight text-bg transition-transform group-hover:rotate-[-8deg]">
              {initials}
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={href(n.id)}
                  className={cn(
                    "relative isolate rounded-full px-3.5 py-2 text-sm transition-colors",
                    active === n.id ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPalette(true)}
              className="hidden items-center gap-2 rounded-full border border-line px-3 py-2 text-xs text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
              aria-label="Open command menu"
            >
              <Command size={13} /> <span>Search</span>
              <kbd className="rounded bg-surface-2 px-1.5 font-mono text-[10px]">Ctrl K</kbd>
            </button>
            <button
              onClick={toggle}
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a
              href={href("contact")}
              className="hidden rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform hover:scale-[1.03] sm:block"
            >
              Let&apos;s talk
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid size-9 place-items-center rounded-full border border-line text-fg lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-3 top-20 z-50 rounded-3xl border border-line-strong bg-bg-2 p-3 shadow-[var(--shadow)] lg:hidden"
          >
            {[...NAV, { id: "contact", label: "Contact" }].map((n) => (
              <a
                key={n.id}
                href={href(n.id)}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-lg text-fg-2 hover:bg-surface-2 hover:text-fg"
              >
                {n.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                setPalette(true);
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left text-lg text-fg-2 hover:bg-surface-2"
            >
              <Command size={16} /> Search everything
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={palette} onClose={() => setPalette(false)} items={items} onToggleTheme={toggle} />
    </>
  );
}
