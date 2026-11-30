import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That path is not on this site.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <section className="bg-forge-navy px-6 pt-36 pb-28">
      <div className="mx-auto max-w-xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-dim">
          404
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.03em] text-text-primary">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-muted">
          That path is not on this site.
        </p>
        <p className="mt-8">
          <Link
            href="/"
            className="font-display text-sm font-semibold text-data-cyan hover:text-text-primary"
          >
            Back to SMF Works
          </Link>
        </p>
      </div>
    </section>
  );
}
