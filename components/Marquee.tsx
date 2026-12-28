import { BrandIcon, hasBrandIcon } from "./BrandIcon";

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="mask-fade-x relative overflow-hidden border-y border-line py-5" aria-label="Technologies I use">
      <div className="animate-marquee flex w-max gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-2.5 text-sm whitespace-nowrap text-muted">
            {hasBrandIcon(t) ? (
              <BrandIcon name={t} size={16} />
            ) : (
              <span className="size-1.5 rounded-full" style={{ background: "var(--grad)" }} />
            )}
            <span className="font-medium tracking-tight">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
