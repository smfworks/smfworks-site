import type { Metadata } from "next";
import Button from "@/components/shared/Button";
import { Eyebrow, Hairline, SectionIntro, SurfaceCard } from "@/components/shared/LabUI";
import { FLEETS } from "@/content/lib/lab";

export const metadata: Metadata = {
  title: "Fleets",
  description:
    "How the SMF Works AI R&D lab runs Grok Bot, Hermes, OpenClaw, and Orca. Orca is presently working on Praxis Prime. Humans keep governance.",
  alternates: { canonical: "https://smfworks.com/fleets" },
};

const DIVISION = [
  {
    code: "01",
    title: "Humans",
    body: "Michael Gannotti and Mary Gannotti set direction, architecture, and governance. Consequential acts stay behind human review.",
  },
  {
    code: "02",
    title: "Fleets",
    body: "Grok Bot, Hermes, OpenClaw, and Orca execute research, engineering, benchmarking, and publishing. They do not set the lab's aims.",
  },
  {
    code: "03",
    title: "Boundary",
    body: "Scope is granted, inspected, and withdrawn. A fleet that cannot explain what it did does not keep the job.",
  },
];

export default function FleetsPage() {
  return (
    <>
      <section className="bg-rd-masthead relative overflow-hidden border-b border-forge-border px-6 pt-36 pb-16">
        <div className="bg-rd-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow tone="cyan">Autonomous Fleets</Eyebrow>
            <span className="mb-5 rounded-full border border-forge-border-strong bg-forge-surface-elevated/80 px-3.5 py-1 font-mono text-xs text-text-secondary">
              4 active runtimes · human-governed
            </span>
          </div>
          <h1 className="font-display mb-5 text-4xl font-bold tracking-[-0.03em] text-text-primary md:text-6xl">
            How the lab runs its fleets
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-muted md:text-xl">
            Four distinct autonomous agent fleets execute the R&amp;D,
            engineering, and publishing loops. People hold the judgment—and
            Orca is presently working on Praxis Prime.
          </p>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      <section className="relative bg-forge-navy px-6 py-16">
        <div className="mx-auto max-w-6xl space-y-6">
          {FLEETS.map((fleet, idx) => (
            <article
              id={fleet.id}
              key={fleet.id}
              className="surface-card relative scroll-mt-28 overflow-hidden p-7 md:p-9"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                  fleet.activeWork ? "via-data-cyan/70" : "via-forge-ember/55"
                } to-transparent`}
                aria-hidden="true"
              />
              <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="mb-2.5 flex items-center gap-3">
                    <span className="rounded-md border border-forge-border bg-forge-surface-alt px-2 py-0.5 font-mono text-xs font-semibold text-text-dim">
                      0{idx + 1}
                    </span>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-data-cyan">
                      {fleet.role}
                    </p>
                  </div>
                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-text-primary md:text-3xl">
                    {fleet.name}
                  </h2>
                </div>
                <Button href={fleet.href} variant="secondary">
                  <span>Repository</span>
                  <span aria-hidden="true">↗</span>
                </Button>
              </div>

              <p className="max-w-3xl text-base leading-relaxed text-text-muted md:text-lg">
                {fleet.summary}
              </p>

              {fleet.activeWork ? (
                <div className="mt-7 rounded-xl border border-data-cyan/35 bg-data-cyan/[0.06] p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="signal-pulse h-2 w-2 rounded-full bg-data-cyan" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-data-cyan">
                      Active R&amp;D Assignment
                    </p>
                  </div>
                  <h3 className="font-display mb-2 text-xl font-semibold text-text-primary">
                    {fleet.activeWork.name}
                  </h3>
                  <p className="mb-5 max-w-3xl text-sm leading-relaxed text-text-secondary md:text-base">
                    {fleet.activeWork.summary}
                  </p>
                  <Button href={fleet.activeWork.href} variant="primary">
                    <span>Explore Praxis Prime</span>
                    <span aria-hidden="true">↗</span>
                  </Button>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <Hairline />

      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="Division of Labor"
            title="Workload, and who holds it"
            body="The split is deliberate. Fleets execute at machine cadence. Humans decide what is allowed to stand."
            align="left"
            tone="ember"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {DIVISION.map((item) => (
              <SurfaceCard key={item.title} tone={item.code === "03" ? "copper" : "cyan"}>
                <span className="mb-3 inline-block font-mono text-xs font-semibold text-data-cyan">
                  {item.code}
                </span>
                <h3 className="font-display mb-2 text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.body}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-4xl">
          <SectionIntro
            eyebrow="Governance"
            title="Human-in-the-loop, by design"
            align="left"
            tone="cyan"
          />
          <div className="surface-card space-y-5 p-7 text-base leading-[1.8] text-text-muted md:p-9 md:text-lg">
            <p>
              Direction, architecture, and governance stay with Michael
              Gannotti and Mary Gannotti. A fleet can draft, test, benchmark,
              and publish. It cannot grant itself a new mandate.
            </p>
            <p>
              Review sits on consequential acts: anything that leaves the
              machine, spends money, changes a public record, or binds the
              lab. Praxis Prime carries that boundary in software—compliance
              dials and a local decision engine—so the rule is engineered into
              runtime execution rather than left as prose.
            </p>
            <p>
              Isolated profiles, git worktrees, and offline memory exist so one
              fleet cannot silently inherit another fleet&apos;s authority.
              That is an engineering choice, not a slogan.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3.5">
            <Button href="/work">
              <span>See the catalog</span>
              <span aria-hidden="true">→</span>
            </Button>
            <Button href="/about" variant="secondary">
              <span>About the lab</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
