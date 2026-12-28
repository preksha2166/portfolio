import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
          This page <span className="font-serif font-normal italic grad-text pr-2">hallucinated.</span>
        </h1>
        <p className="mt-4 text-muted">The link you followed doesn&apos;t exist. The rest of the site does, I promise.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg">
          Back home
        </Link>
      </div>
    </main>
  );
}
