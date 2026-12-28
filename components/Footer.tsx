import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";
import { BrandIcon } from "./BrandIcon";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8">
      <div className="overflow-hidden">
        <p
          aria-hidden
          className="pointer-events-none -mb-4 text-center font-serif text-[18vw] leading-none tracking-tight text-transparent italic select-none sm:-mb-8 lg:text-[13rem]"
          style={{ WebkitTextStroke: "1px var(--border-strong)" }}
        >
          {profile.firstName}
        </p>
      </div>
      <div className="flex flex-col items-center justify-between gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row">
        <p>
          © <CurrentYear /> {profile.name} · Built with Next.js, designed &amp; shipped from Seattle.
        </p>
        <div className="flex items-center gap-1">
          {socials.map((s) => (
            <a
              key={s.platform}
              href={s.href}
              target="_blank"
              rel="noopener"
              aria-label={s.label}
              className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <BrandIcon name={s.platform} size={15} />
            </a>
          ))}
          <a href="#" aria-label="Back to top" className="ml-2 grid size-9 place-items-center rounded-full border border-line text-fg hover:border-line-strong">
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
