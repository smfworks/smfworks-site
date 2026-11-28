export default function LabTopology() {
  return (
    <div
      className="surface-card relative overflow-hidden rounded-2xl border border-forge-border-strong/80 p-6 sm:p-7"
      aria-label="SMF Works operating architecture: human governance directing four autonomous agent fleets feeding four public ecosystem outputs"
    >
      {/* Top specular highlight */}
      <div
        className="hairline-signal pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-data-cyan/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Telemetry header */}
      <div className="mb-5 flex items-center justify-between border-b border-forge-border pb-3.5">
        <div className="flex items-center gap-2">
          <span className="signal-pulse h-2 w-2 rounded-full bg-data-cyan" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-text-secondary">
            Lab Architecture
          </span>
        </div>
        <span className="rounded-md border border-forge-border bg-forge-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-data-cyan">
          4 Active Fleets
        </span>
      </div>

      {/* Layer 01: Human Governance */}
      <div className="rounded-xl border border-forge-ember/35 bg-forge-ember/[0.06] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-forge-ember">
            01 · Human Direction &amp; Governance
          </span>
          <span className="font-mono text-[10px] text-text-dim">MANDATE</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-lg border border-forge-border bg-forge-navy/80 px-3 py-2">
            <p className="font-display font-semibold text-text-primary">Michael Gannotti</p>
            <p className="mt-0.5 font-mono text-[10px] text-text-dim">Principal AI</p>
          </div>
          <div className="rounded-lg border border-forge-border bg-forge-navy/80 px-3 py-2">
            <p className="font-display font-semibold text-text-primary">Mary Gannotti</p>
            <p className="mt-0.5 font-mono text-[10px] text-text-dim">COO</p>
          </div>
        </div>
      </div>

      {/* Connector trace */}
      <div className="my-2.5 flex items-center justify-center" aria-hidden="true">
        <div className="flex flex-col items-center">
          <span className="h-4 w-px bg-gradient-to-b from-forge-ember/60 to-data-cyan/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-data-cyan shadow-[0_0_8px_#22d3ee]" />
        </div>
      </div>

      {/* Layer 02: Autonomous Fleets */}
      <div className="rounded-xl border border-data-cyan/30 bg-data-cyan/[0.04] p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-data-cyan">
            02 · Autonomous Execution Fleets
          </span>
          <span className="font-mono text-[10px] text-text-dim">R&amp;D LOOPS</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { name: "Grok Bot", tag: "Coding & Media" },
            { name: "Hermes", tag: "Self-Improving" },
            { name: "OpenClaw", tag: "Local Gateway" },
            { name: "Orca", tag: "→ Praxis Prime", active: true },
          ].map((fleet) => (
            <div
              key={fleet.name}
              className={`rounded-lg border px-3 py-2.5 ${
                fleet.active
                  ? "border-data-cyan/45 bg-data-cyan/10"
                  : "border-forge-border bg-forge-navy/85"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <p className="font-display text-sm font-semibold text-text-primary">
                  {fleet.name}
                </p>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    fleet.active ? "bg-data-cyan" : "bg-forge-ember/80"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p
                className={`mt-0.5 font-mono text-[10px] ${
                  fleet.active ? "text-data-cyan" : "text-text-dim"
                }`}
              >
                {fleet.tag}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Connector trace */}
      <div className="my-2.5 flex items-center justify-center" aria-hidden="true">
        <div className="flex flex-col items-center">
          <span className="h-4 w-px bg-gradient-to-b from-data-cyan/60 to-forge-border-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-forge-ember/80" />
        </div>
      </div>

      {/* Layer 03: Public Ecosystem */}
      <div className="rounded-xl border border-forge-border bg-forge-surface-alt/90 p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
            03 · Public Ecosystem Record
          </span>
          <span className="font-mono text-[10px] text-text-dim">OPEN</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px] text-text-muted">
          <span className="truncate rounded-md border border-forge-border/80 bg-forge-navy px-2.5 py-1.5">
            SMF Clearinghouse
          </span>
          <span className="truncate rounded-md border border-forge-border/80 bg-forge-navy px-2.5 py-1.5">
            SMF WisdomForge
          </span>
          <span className="truncate rounded-md border border-forge-border/80 bg-forge-navy px-2.5 py-1.5">
            Agent Shootout
          </span>
          <span className="truncate rounded-md border border-forge-border/80 bg-forge-navy px-2.5 py-1.5">
            GitHub / smfworks
          </span>
        </div>
      </div>
    </div>
  );
}
