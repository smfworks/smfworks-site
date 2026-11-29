import type { Metadata } from "next";
import Button from "@/components/shared/Button";
import { Eyebrow, Hairline, SectionIntro, SurfaceCard } from "@/components/shared/LabUI";
import GrokBotCatalog from "@/components/work/GrokBotCatalog";
import {
  GROK_BOT_TEMPLATES,
  GROK_BOT_TEMPLATES_REPO_URL,
  OPEN_CHARACTERS,
  OPEN_CHARACTERS_REPO_URL,
  WORK_ITEMS,
  type WorkItem,
} from "@/content/lib/lab";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Public R&D catalog: ecosystem platforms, published books, Grok Bot Templates, SMF Open Characters, and active open-source repositories.",
  alternates: { canonical: "https://smfworks.com/work" },
};

const KIT_CONTENTS = [
  "Reference stills",
  "Locked identity block",
  "Story",
  "Still & image-to-video prompts",
  "Suno voice prompt",
  "Short proof video",
];

function WorkItemGrid({
  items,
  isRepos = false,
  tone = "copper",
}: {
  items: WorkItem[];
  isRepos?: boolean;
  tone?: "cyan" | "copper";
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {items.map((item) => (
        <SurfaceCard
          key={`${item.group}-${item.name}`}
          href={item.href}
          tone={tone}
          className="flex flex-col"
        >
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                  item.status === "Active" || item.status === "Live"
                    ? "border-data-cyan/35 bg-data-cyan/12 text-data-cyan"
                    : "border-forge-ember/35 bg-forge-ember/10 text-forge-ember"
                }`}
              >
                {item.status}
              </span>
              <span className="font-mono text-xs text-text-dim">{item.tagline}</span>
            </div>
            <span
              className="font-mono text-xs text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan"
              aria-hidden="true"
            >
              ↗
            </span>
          </div>
          <h3
            className={`mb-2 text-xl font-semibold text-text-primary transition-colors ${
              isRepos
                ? "font-mono group-hover:text-data-cyan"
                : "font-display group-hover:text-forge-ember-bright"
            }`}
          >
            {item.name}
          </h3>
          <p className="text-sm leading-relaxed text-text-muted">{item.description}</p>
        </SurfaceCard>
      ))}
    </div>
  );
}

export default function WorkPage() {
  const platforms = WORK_ITEMS.filter((item) => item.group === "platforms");
  const books = WORK_ITEMS.filter((item) => item.group === "books");
  const repos = WORK_ITEMS.filter((item) => item.group === "repos");
  const totalEntries =
    WORK_ITEMS.length + GROK_BOT_TEMPLATES.length + OPEN_CHARACTERS.length;

  const sectionIndex = [
    { id: "platforms", code: "01", label: "Ecosystem platforms", count: platforms.length },
    { id: "books", code: "02", label: "Published books", count: books.length },
    {
      id: "grok-bot-templates",
      code: "03",
      label: "Grok Bot Templates",
      count: GROK_BOT_TEMPLATES.length,
    },
    {
      id: "smf-open-characters",
      code: "04",
      label: "SMF Open Characters",
      count: OPEN_CHARACTERS.length,
    },
    { id: "open-source-rd", code: "05", label: "Active open-source R&D", count: repos.length },
  ];

  return (
    <>
      {/* MASTHEAD */}
      <section className="bg-rd-masthead relative overflow-hidden border-b border-forge-border px-6 pt-36 pb-16">
        <div className="bg-rd-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow tone="cyan">Public Catalog</Eyebrow>
            <span className="mb-5 rounded-full border border-forge-border-strong bg-forge-surface-elevated/80 px-3.5 py-1 font-mono text-xs text-text-secondary">
              {totalEntries} indexed entries
            </span>
          </div>
          <h1 className="font-display mb-5 text-4xl font-bold tracking-[-0.03em] text-text-primary md:text-6xl">
            Public R&amp;D catalog
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-muted">
            Platforms, published books, ready-made Grok Bot templates, open CC0
            characters, and open-source repositories built by the lab. Daily
            field dispatches live at SMF Clearinghouse; this page indexes
            everything we ship in the open.
          </p>

          {/* Section quick-jump telemetry strip */}
          <nav
            aria-label="Catalog sections"
            className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {sectionIndex.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="group flex items-center justify-between gap-2 rounded-xl border border-forge-border/80 bg-forge-surface-alt/75 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-data-cyan/45 hover:bg-forge-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold text-data-cyan">
                    {sec.code}
                  </span>
                  <span className="truncate font-display text-xs font-semibold text-text-secondary transition-colors group-hover:text-text-primary">
                    {sec.label}
                  </span>
                </div>
                <span className="shrink-0 rounded-md border border-forge-border bg-forge-navy px-1.5 py-0.5 font-mono text-[10px] text-text-dim">
                  {sec.count}
                </span>
              </a>
            ))}
          </nav>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      {/* 01 · ECOSYSTEM PLATFORMS */}
      <section id="platforms" className="relative scroll-mt-24 bg-forge-navy px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="01"
            title="Ecosystem platforms"
            body="SMF Clearinghouse, SMF WisdomForge, Agent Shootout, and GitHub—live public platforms across research, learning, evaluation, and open source."
            align="left"
            tone="cyan"
          />
          <WorkItemGrid items={platforms} tone="cyan" />
        </div>
      </section>

      {/* 02 · PUBLISHED BOOKS */}
      <section id="books" className="relative scroll-mt-24 bg-forge-navy px-6 py-16">
        <div className="mb-16">
          <Hairline />
        </div>
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="02"
            title="Published books"
            body="Published titles on Amazon alongside the open-access collection in smf-works-books."
            align="left"
            tone="ember"
          />
          <WorkItemGrid items={books} tone="copper" />
        </div>
      </section>

      {/* 03 · GROK BOT TEMPLATES */}
      <section id="grok-bot-templates" className="relative scroll-mt-24 bg-forge-navy px-6 py-16">
        <div className="mb-16">
          <Hairline />
        </div>
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="03 · Ready-Made Bots"
            title="Grok Bot Templates"
            body="Published by Michael Gannotti and SMF Works. Each template is a ready-made bot—one click adds it directly to Grok Bot."
            align="left"
            tone="cyan"
          />

          {/* Setup flow, unofficial notice & repo link */}
          <div className="surface-card relative mb-8 overflow-hidden p-5 sm:p-6">
            <div
              className="hairline-signal pointer-events-none absolute inset-x-0 top-0 h-px opacity-75"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-data-cyan">
                    How to use
                  </span>
                  <span className="h-3 w-px bg-forge-border-strong" aria-hidden="true" />
                  <ol className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-text-secondary">
                    <li className="inline-flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-semibold text-data-cyan">1.</span>
                      <span>Open any template link</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-semibold text-data-cyan">2.</span>
                      <span>Click Add to Grok Bot</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-semibold text-data-cyan">3.</span>
                      <span>The bot walks you through a short setup</span>
                    </li>
                  </ol>
                </div>
                <p className="font-mono text-xs text-text-dim">
                  Unofficial community project by SMF Works, not affiliated with SpaceXAI.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <span className="rounded-full border border-data-cyan/30 bg-data-cyan/10 px-3 py-1 font-mono text-xs font-medium text-data-cyan">
                  {GROK_BOT_TEMPLATES.length} live templates
                </span>
                <Button href={GROK_BOT_TEMPLATES_REPO_URL} variant="secondary">
                  <span>smfworks/grok-bot-templates</span>
                  <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </div>

          <GrokBotCatalog templates={GROK_BOT_TEMPLATES} />
        </div>
      </section>

      {/* 04 · SMF OPEN CHARACTERS */}
      <section id="smf-open-characters" className="relative scroll-mt-24 bg-forge-navy px-6 py-16">
        <div className="mb-16">
          <Hairline />
        </div>
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="04 · CC0 1.0 Character Library"
            title="SMF Open Characters"
            body="A public catalog of original, fully fictional, photoreal characters shipped with full production kits—open under CC0 1.0 for any purpose, including commercial work."
            align="left"
            tone="ember"
          />

          {/* Kit manifest & repository bar */}
          <div className="surface-card relative mb-8 overflow-hidden p-5 sm:p-6">
            <div
              className="hairline-signal pointer-events-none absolute inset-x-0 top-0 h-px opacity-75"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-forge-ember/40 bg-forge-ember/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forge-ember">
                    CC0 1.0 · Public Domain
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-dim">
                    Full kit included per character
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {KIT_CONTENTS.map((part) => (
                    <span
                      key={part}
                      className="rounded-md border border-forge-border bg-forge-surface-alt px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                    >
                      {part}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <span className="rounded-full border border-forge-ember/30 bg-forge-ember/10 px-3 py-1 font-mono text-xs font-medium text-forge-ember-bright">
                  {OPEN_CHARACTERS.length} locked characters
                </span>
                <Button href={OPEN_CHARACTERS_REPO_URL} variant="secondary">
                  <span>smfworks/smf-open-characters</span>
                  <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </div>

          {/* 6 locked character dossier cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OPEN_CHARACTERS.map((character) => (
              <SurfaceCard
                key={character.folder}
                href={character.href}
                tone="copper"
                className="flex flex-col"
              >
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-forge-ember/35 bg-forge-ember/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-forge-ember">
                      {character.id}
                    </span>
                    <span className="font-mono text-[11px] text-text-dim">
                      /{character.folder}
                    </span>
                  </div>
                  <span
                    className="font-mono text-xs text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forge-ember-bright"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-text-primary transition-colors group-hover:text-forge-ember-bright">
                  {character.name}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-muted">
                  {character.hook}
                </p>

                <div className="mt-5 border-t border-forge-border/75 pt-3.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {character.genres.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full border border-forge-border-strong/80 bg-forge-surface-alt px-2.5 py-0.5 font-mono text-[10px] font-medium text-text-secondary"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              </SurfaceCard>
            ))}
          </div>

          {/* CC0 1.0 & fictional disclosure notice */}
          <div className="mt-6 rounded-xl border border-forge-border bg-forge-surface-alt/80 px-5 py-4 text-xs leading-relaxed text-text-muted sm:px-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-forge-ember">
                  License &amp; Optional Credit
                </p>
                <p>
                  Released under <strong className="font-semibold text-text-secondary">CC0 1.0</strong>.
                  Use for any purpose, including commercial projects. Credit is optional:
                  &ldquo;Character from the SMF Open Character Library by SMF Works.&rdquo;
                </p>
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
                  Fictional Notice &amp; Boundaries
                </p>
                <p>
                  These characters are fictional; they are not portraits of real
                  people. Do not present a character or the library as an
                  official SMF Works endorsement unless agreed in writing.
                  Character names are not licensed as trademarks by the waiver.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · ACTIVE OPEN-SOURCE R&D */}
      <section id="open-source-rd" className="relative scroll-mt-24 bg-forge-navy px-6 py-16">
        <div className="mb-16">
          <Hairline />
        </div>
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="05"
            title="Active open-source R&D"
            body="Repositories the lab runs and ships in public. Status reflects the live GitHub record."
            align="left"
            tone="cyan"
          />
          <WorkItemGrid items={repos} isRepos tone="cyan" />
        </div>
      </section>
    </>
  );
}
