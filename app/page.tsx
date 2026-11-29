import type { Metadata } from "next";
import Button from "@/components/shared/Button";
import LabTopology from "@/components/shared/LabTopology";
import SupportCta from "@/components/shared/SupportCta";
import { Hairline, SectionIntro, SurfaceCard } from "@/components/shared/LabUI";
import {
  ECOSYSTEM,
  FLEETS,
  FOUNDER_X_HANDLE,
  FOUNDER_X_URL,
  LAB_HIGHLIGHTS,
  LAB_PILLARS,
} from "@/content/lib/lab";

export const metadata: Metadata = {
  title: "SMF Works | AI R&D Project Lab",
  description:
    "SMF Works is an AI R&D project lab at the intersection of AI and human interaction, and of personal and organizational transformation in the age of autonomous AI.",
  alternates: { canonical: "https://smfworks.com" },
};

function domainLabel(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="bg-rd-hero relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="bg-rd-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-forge-border-strong/80 bg-forge-surface-alt/85 px-4 py-1.5 backdrop-blur-md">
                <span className="signal-pulse h-2 w-2 rounded-full bg-data-cyan" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary">
                  SMF Works · AI R&amp;D Project Lab
                </span>
              </div>

              <h1 className="font-display text-balance bg-gradient-to-b from-[#ffffff] via-[#f1f5fb] to-[#b9c6dc] bg-clip-text text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-transparent sm:text-5xl md:text-[3.5rem]">
                Research at the intersection of human judgment and autonomous AI.
              </h1>

              <div className="hairline-signal mt-6 h-px w-36 opacity-85" aria-hidden="true" />

              <p className="text-pretty mt-6 max-w-2xl text-base leading-[1.75] text-text-muted sm:text-lg">
                SMF Works is an independent AI R&amp;D project lab studying
                AI/human interaction and personal and organizational
                transformation in the age of autonomous AI. Humans hold
                direction, architecture, and governance; four autonomous agent
                fleets execute the research, engineering, benchmarking, and
                publishing loops in the open.
              </p>

              {/* Front-and-center founder X engagement module */}
              <div className="relative mt-7 overflow-hidden rounded-2xl border border-forge-ember/45 bg-gradient-to-br from-[#141a2b]/95 via-[#0d1220]/96 to-[#090d16]/98 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_-20px_rgba(0,0,0,0.9),0_0_38px_-18px_rgba(245,166,35,0.28)] sm:p-6">
                <div
                  className="hairline-signal pointer-events-none absolute inset-x-0 top-0 h-px opacity-90"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -top-16 -right-12 h-40 w-40 rounded-full bg-forge-ember/12 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <span
                        className="signal-pulse h-2 w-2 rounded-full bg-forge-ember"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-forge-ember">
                        Founder Direct · Live on X
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-forge-ember/35 bg-forge-ember/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-forge-ember-bright">
                      <XIcon className="h-3 w-3" />
                      <span>{FOUNDER_X_HANDLE}</span>
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-text-primary sm:text-2xl">
                    Talk with Michael Gannotti on X
                  </h2>

                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-text-secondary">
                    Founder of SMF Works. Follow daily R&amp;D field notes,
                    autonomous fleet tests, and open-source releases—or reply
                    directly with questions, feedback, and lab ideas.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button href={FOUNDER_X_URL} variant="primary" className="w-full sm:w-auto">
                      <XIcon className="h-4 w-4 shrink-0" />
                      <span>
                        Engage Michael Gannotti on X ({FOUNDER_X_HANDLE})
                      </span>
                      <span aria-hidden="true">↗</span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Secondary lab navigation */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button href="/fleets" variant="secondary">
                  <span>Explore the fleets</span>
                  <span aria-hidden="true">→</span>
                </Button>
                <Button href="https://www.smfclearinghouse.com" variant="secondary">
                  <span>SMF Clearinghouse</span>
                  <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LabTopology />
            </div>
          </div>

          {/* Ecosystem quick-access telemetry strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 border-t border-forge-border/80 pt-8 sm:grid-cols-4">
            {ECOSYSTEM.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-xl border border-forge-border/80 bg-forge-surface-alt/75 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-data-cyan/45 hover:bg-forge-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-text-primary transition-colors group-hover:text-data-cyan">
                    {item.name}
                  </span>
                  <span className="font-mono text-xs text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <span className="mt-1 truncate font-mono text-[11px] text-text-dim">
                  {domainLabel(item.href)}
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      {/* LAB PILLARS */}
      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Research Mandate"
            title="What we do in the lab"
            body="Three active lines of AI R&D—built in public, measured honestly, and open for anyone to inspect or run."
            tone="cyan"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {LAB_PILLARS.map((pillar, idx) => (
              <SurfaceCard key={pillar.title} tone={idx === 1 ? "copper" : "cyan"}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-md border border-forge-border bg-forge-surface-alt px-2.5 py-1 font-mono text-xs font-semibold text-data-cyan">
                    0{idx + 1}
                  </span>
                  <span className="h-px flex-1 ml-3 bg-forge-border/80" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-3 text-xl font-semibold tracking-[-0.015em] text-text-primary">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{pillar.summary}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      {/* FOUR AUTONOMOUS FLEETS */}
      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Autonomous Fleets"
            title="Four agent fleets running in parallel"
            body="Grok Bot, Hermes, OpenClaw, and Orca execute distinct R&D, engineering, benchmarking, and publishing loops—with Orca presently working on Praxis Prime."
            tone="ember"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FLEETS.map((fleet, idx) => (
              <SurfaceCard
                key={fleet.id}
                href={fleet.href}
                tone={fleet.activeWork ? "cyan" : "copper"}
                className="flex flex-col"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-text-dim">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full border border-data-cyan/30 bg-data-cyan/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-data-cyan">
                      {fleet.role}
                    </span>
                  </div>
                  <span className="font-mono text-sm text-text-dim transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <h3 className="font-display mb-2.5 text-2xl font-bold tracking-[-0.02em] text-text-primary transition-colors group-hover:text-forge-ember-bright">
                  {fleet.name}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{fleet.summary}</p>

                {fleet.activeWork ? (
                  <div className="mt-5 rounded-xl border border-data-cyan/30 bg-data-cyan/[0.06] p-4">
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className="signal-pulse h-1.5 w-1.5 rounded-full bg-data-cyan" aria-hidden="true" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-data-cyan">
                        Active R&amp;D · {fleet.activeWork.name}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {fleet.activeWork.summary}
                    </p>
                  </div>
                ) : null}

                <div className="mt-auto pt-5 font-mono text-[11px] text-text-dim">
                  {domainLabel(fleet.href)}
                </div>
              </SurfaceCard>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/fleets" variant="secondary">
              <span>Inspect fleet architecture &amp; governance</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </section>

      <Hairline />

      {/* ECOSYSTEM */}
      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Ecosystem"
            title="The SMF Works ecosystem"
            body="Four live public platforms: daily field dispatches, human learning, competitive agent evaluations, and the open-source codebase."
            tone="cyan"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ECOSYSTEM.map((item) => (
              <SurfaceCard key={item.name} href={item.href} tone="cyan" className="flex flex-col">
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-data-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-data-cyan" aria-hidden="true" />
                    {domainLabel(item.href)}
                  </span>
                  <span className="font-mono text-sm text-text-dim transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <h3 className="font-display mb-2 text-2xl font-semibold tracking-[-0.02em] text-text-primary transition-colors group-hover:text-data-cyan">
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.summary}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      {/* RECENT LAB SHIPMENTS */}
      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Public Record"
            title="Active R&D and open releases"
            body="Real repositories with working code and test suites. Browse the full catalog on Work or inspect all repos on GitHub."
            tone="ember"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LAB_HIGHLIGHTS.map((item) => (
              <SurfaceCard
                key={item.title}
                href={item.href}
                tone={item.source === "Active" ? "cyan" : "copper"}
                className="flex flex-col"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      item.source === "Active"
                        ? "border-data-cyan/35 bg-data-cyan/12 text-data-cyan"
                        : "border-forge-ember/35 bg-forge-ember/10 text-forge-ember"
                    }`}
                  >
                    {item.source}
                  </span>
                  <span className="font-mono text-xs text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <h3 className="font-display mb-2 text-lg font-semibold text-text-primary transition-colors group-hover:text-forge-ember-bright">
                  {item.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-text-muted">{item.summary}</p>
              </SurfaceCard>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/work" variant="secondary">
              <span>View full R&amp;D catalog</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </section>

      <Hairline />

      {/* LEADERSHIP */}
      <section id="leadership" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-5xl">
          <SectionIntro
            eyebrow="Leadership"
            title="Humans hold the mandate"
            body="Michael Gannotti sets direction, architecture, and governance. Autonomous fleets execute inside those bounds."
            align="left"
            tone="cyan"
          />
          <div className="max-w-xl">
            <SurfaceCard tone="copper">
              <div className="mb-4 flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-forge-ember/40 bg-forge-ember/12 font-display text-sm font-bold text-forge-ember">
                  MG
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-forge-ember">
                    Founder
                  </p>
                  <h3 className="font-display text-xl font-semibold text-text-primary">
                    Michael Gannotti
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-text-muted">
                Sets research direction, system architecture, and the boundary
                between what an autonomous agent may execute and what a human
                must review and decide.
              </p>
              <div className="mt-4 border-t border-forge-border/70 pt-3.5">
                <a
                  href={FOUNDER_X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium text-forge-ember transition-colors hover:text-forge-ember-bright"
                >
                  <XIcon className="h-3.5 w-3.5" />
                  <span>Engage on X · {FOUNDER_X_HANDLE}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </SurfaceCard>
          </div>
          <div className="mt-8">
            <Button href="/about" variant="secondary">
              <span>About the lab</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </section>

      <Hairline />

      <SupportCta />
    </>
  );
}
