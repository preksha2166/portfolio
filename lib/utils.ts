export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-11" → "Nov 2025", "2025" → "2025", "2026-12-25" → "Dec 25, 2026" */
export function fmtDate(d?: string) {
  if (!d) return "Present";
  const [y, m, day] = d.split("-");
  if (!m) return y;
  if (!day) return `${MONTHS[Number(m) - 1]} ${y}`;
  return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
}

export function fmtRange(start: string, end?: string) {
  const s = fmtDate(start);
  const e = fmtDate(end);
  return s === e ? s : `${s} — ${e}`;
}

/** stable small hash for procedural art */
export function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function compact(n: number) {
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}
