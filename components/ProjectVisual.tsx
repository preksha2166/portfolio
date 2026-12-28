import Image from "next/image";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";

/**
 * A project's picture. With a screenshot (`image` in content/projects.ts) it is shown in a
 * browser-window frame floating over the project's generated art; without one, the
 * generated art alone is used. Either way every card looks finished.
 */
export function ProjectVisual({
  p,
  className,
  variant = "card",
  priority = false,
}: {
  p: Project;
  className?: string;
  variant?: "card" | "thumb" | "hero";
  priority?: boolean;
}) {
  if (!p.image) return <ProjectCover project={p} className={cn("block", className)} />;
  const live = p.links?.find((l) => /live|demo/i.test(l.label))?.href;
  // no public demo: say so honestly instead of showing a made-up address
  const host = live ? live.replace(/^https?:\/\//, "").replace(/\/$/, "") : "localhost · local demo";
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <ProjectCover project={p} className="absolute inset-0 h-full w-full" />
      <div
        className={cn(
          "absolute overflow-hidden border border-white/15 bg-[#0b0b12] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)] transition-transform duration-700 group-hover:-translate-y-1",
          variant === "thumb" && "inset-x-[8%] top-[16%] -bottom-[30%] rounded-lg",
          variant === "card" && "inset-x-[7%] top-[11%] -bottom-[18%] rounded-xl",
          variant === "hero" && "inset-x-[6%] top-[8%] -bottom-[12%] rounded-2xl",
        )}
      >
        <div className={cn("flex items-center gap-1.5 border-b border-white/10 bg-white/[0.06]", variant === "thumb" ? "h-4 px-2" : "h-7 px-3")}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className={cn("rounded-full", variant === "thumb" ? "size-1.5" : "size-2.5")} style={{ background: c }} />
          ))}
          {variant !== "thumb" && host && (
            <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] text-white/60">{host}</span>
          )}
        </div>
        <Image
          src={p.image}
          alt={`${p.title} screenshot`}
          width={1440}
          height={900}
          priority={priority}
          sizes={variant === "hero" ? "(max-width: 1200px) 100vw, 1100px" : variant === "card" ? "(max-width: 768px) 100vw, 640px" : "400px"}
          className="h-auto w-full object-cover object-top"
        />
      </div>
    </div>
  );
}
