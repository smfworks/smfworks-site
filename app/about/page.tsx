import type { Metadata } from "next";
import Button from "@/components/shared/Button";
import SupportCta from "@/components/shared/SupportCta";
import { Eyebrow, Hairline, SectionIntro, SurfaceCard } from "@/components/shared/LabUI";

export const metadata: Metadata = {
  title: "About",
  description:
    "SMF Works is an AI R&D project lab led by Michael Gannotti, Founder and Principal AI, and Mary Gannotti, COO. The subject is AI and human interaction, and transformation in the age of autonomous AI.",
  alternates: { canonical: "https://smfworks.com/about" },
};

const PRINCIPLES = [
  {
    title: "Humans hold the mandate",
    desc: "Direction, architecture, and governance stay with people. Fleets execute. They do not appoint themselves.",
  },
  {
    title: "Study the interaction",
    desc: "The lab's subject is how people and autonomous systems share judgment—in personal life and in organizations.",
  },
  {
    title: "Publish the record",
    desc: "Findings go to SMF Clearinghouse. Tools, templates, and benchmarks go to GitHub. Evaluations go to Agent Shootout.",
  },
  {
    title: "Inspect before trust",
    desc: "A result that cannot be reproduced or explained does not ship. Scope is earned and can be withdrawn.",
  },
  {
    title: "Transformation is the work",
    desc: "Personal and organizational change in the age of autonomous AI is the research question, not a side effect of tooling.",
  },
  {
    title: "Open where it can be open",
    desc: "Templates, memory systems, benchmarks, and books are public so others can run the same loops and verify the claims.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-rd-masthead relative overflow-hidden border-b border-forge-border px-6 pt-36 pb-16">
        <div className="bg-rd-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <Eyebrow tone="cyan">About</Eyebrow>
          <h1 className="font-display mb-5 text-4xl font-bold tracking-[-0.03em] text-text-primary md:text-6xl">
            An AI R&amp;D project lab.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-muted md:text-xl">
            SMF Works studies AI and human interaction, and personal and
            organizational transformation in the age of autonomous AI.
          </p>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      <section className="relative bg-forge-navy px-6 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          <SurfaceCard tone="copper">
            <div className="mb-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-forge-ember/40 bg-forge-ember/12 font-display text-sm font-bold text-forge-ember">
                MG
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-forge-ember">
                  Founder / Principal AI
                </p>
                <h2 className="font-display text-2xl font-semibold text-text-primary">
                  Michael Gannotti
                </h2>
              </div>
            </div>
            <p className="leading-relaxed text-text-muted">
              Michael leads the lab. Thirty years in enterprise technology, most
              recently as a Principal AI Solutions Engineer. He sets research
              direction and system architecture, and he keeps consequential
              decisions with people.
            </p>
          </SurfaceCard>
          <SurfaceCard tone="cyan">
            <div className="mb-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-data-cyan/40 bg-data-cyan/12 font-display text-sm font-bold text-data-cyan">
                MG
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-data-cyan">
                  Chief Operating Officer
                </p>
                <h2 className="font-display text-2xl font-semibold text-text-primary">
                  Mary Gannotti
                </h2>
              </div>
            </div>
            <p className="leading-relaxed text-text-muted">
              Mary is Chief Operating Officer. She holds operating discipline:
              how fleets are tasked, how work is reviewed, and how the lab stays
              accountable for what it publishes and ships.
            </p>
          </SurfaceCard>
        </div>
      </section>

      <Hairline />

      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-4xl">
          <SectionIntro
            eyebrow="Research Thesis"
            title="The question the lab is built to answer"
            align="left"
            tone="ember"
          />
          <div className="surface-card space-y-5 p-7 text-base leading-[1.82] text-text-muted md:p-9 md:text-lg">
            <p>
              Autonomous agents can already draft, code, search, and publish.
              The open question is not whether they can act. It is how people
              and organizations change when action becomes cheap while judgment
              remains scarce.
            </p>
            <p>
              SMF Works runs that question in public. Four fleets—Grok Bot,
              Hermes, OpenClaw, and Orca—execute the labor. Orca is presently
              working on Praxis Prime, a local-first Linux agent with compliance
              dials and a local decision engine. Michael and Mary set the
              boundary those systems are not allowed to cross.
            </p>
            <p>
              The ecosystem around the lab is the record: daily research at SMF
              Clearinghouse, human learning at SMF WisdomForge, head-to-head
              evaluations at Agent Shootout, and the code on GitHub.
            </p>
          </div>
        </div>
      </section>

      <Hairline />

      <section className="section-padding relative bg-forge-navy px-6">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="Operating Principles"
            title="How the lab works"
            align="left"
            tone="cyan"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <SurfaceCard key={item.title} tone={idx % 2 === 0 ? "cyan" : "copper"}>
                <span className="mb-3 inline-block font-mono text-xs font-semibold text-data-cyan">
                  0{idx + 1}
                </span>
                <h3 className="font-display mb-2 text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.desc}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      <SupportCta />

      <section className="relative bg-forge-navy px-6 pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-text-dim">
            Contact
          </p>
          <h2 className="font-display mb-4 text-2xl font-bold text-text-primary md:text-3xl">
            Write the lab
          </h2>
          <p className="mb-7 text-text-muted">
            Notes about the research, the fleets, or the public work. Michael reads them.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Button href="/contact">
              <span>Contact</span>
              <span aria-hidden="true">→</span>
            </Button>
            <Button href="mailto:michael@smfworks.com" variant="secondary">
              michael@smfworks.com
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
