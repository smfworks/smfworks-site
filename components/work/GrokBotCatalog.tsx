"use client";

import { useMemo, useState } from "react";
import type { GrokBotTemplate } from "@/content/lib/lab";

export default function GrokBotCatalog({
  templates,
}: {
  templates: GrokBotTemplate[];
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return templates;
    return templates.filter(
      (bot) =>
        bot.name.toLowerCase().includes(q) ||
        bot.summary.toLowerCase().includes(q)
    );
  }, [query, templates]);

  return (
    <div>
      {/* Inline catalog filter bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="grok-bot-filter" className="sr-only">
            Filter Grok Bot templates
          </label>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-dim"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            id="grok-bot-filter"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter ${templates.length} templates by name or use case...`}
            className="w-full rounded-xl border border-forge-border-strong/80 bg-forge-surface-alt/90 py-2.5 pr-4 pl-10 text-sm text-text-primary placeholder:text-text-dim transition-colors focus:border-data-cyan/60 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3 font-mono text-xs text-text-dim">
          <span>
            Showing{" "}
            <strong className="font-semibold text-text-secondary">
              {filtered.length}
            </strong>{" "}
            of {templates.length} templates
          </span>
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-md border border-forge-border bg-forge-surface-alt px-2.5 py-1 text-[11px] text-data-cyan transition-colors hover:border-data-cyan/50 hover:text-text-primary"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card p-8 text-center">
          <p className="font-display text-base font-semibold text-text-primary">
            No matching templates
          </p>
          <p className="mt-1.5 text-sm text-text-muted">
            No Grok Bot templates matched &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 rounded-lg border border-data-cyan/40 bg-data-cyan/10 px-3.5 py-1.5 font-mono text-xs font-medium text-data-cyan transition-colors hover:bg-data-cyan/20"
          >
            Show all {templates.length} templates
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((bot) => {
            const index = templates.indexOf(bot) + 1;
            return (
              <article
                key={bot.name}
                className="surface-card card-lift group flex flex-col overflow-hidden p-5"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-data-cyan/65 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-forge-border bg-forge-surface-alt px-2 py-0.5 font-mono text-[10px] font-semibold text-text-dim">
                    {String(index).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-data-cyan/90">
                    Grok Bot
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-text-primary transition-colors group-hover:text-data-cyan">
                  {bot.name}
                </h3>

                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-text-muted">
                  {bot.summary}
                </p>

                {bot.companionRepo ? (
                  <div className="mt-3">
                    <a
                      href={bot.companionRepo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-forge-border bg-forge-surface-alt/90 px-2.5 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-forge-ember/50 hover:text-forge-ember-bright"
                    >
                      <span>Repo: {bot.companionRepo.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                ) : null}

                <div className="mt-4 border-t border-forge-border/75 pt-3.5">
                  <a
                    href={bot.addUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-lg border border-data-cyan/35 bg-data-cyan/[0.08] px-3.5 py-2 font-display text-xs font-semibold tracking-[0.01em] text-data-cyan transition-all duration-200 hover:border-data-cyan/70 hover:bg-data-cyan/16 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember"
                  >
                    <span>Add to Grok Bot</span>
                    <span className="font-mono text-xs" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
