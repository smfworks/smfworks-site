import type { Metadata } from "next";
import { Eyebrow, Hairline, SectionIntro, SurfaceCard } from "@/components/shared/LabUI";
import { WORK_ITEMS } from "@/content/lib/lab";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Public R&D catalog: SMF Clearinghouse, SMF WisdomForge, Agent Shootout, GitHub, active open-source repos, and published books.",
  alternates: { canonical: "https://smfworks.com/work" },
};

const GROUPS: { key: (typeof WORK_ITEMS)[number]["group"]; title: string; body: string }[] = [
  {
    key: "platforms",
    title: "Ecosystem platforms",
    body: "SMF Clearinghouse, SMF WisdomForge, Agent Shootout, and GitHub—live public platforms across research, learning, evaluation, and open source.",
  },
  {
    key: "repos",
    title: "Active open-source R&D",
    body: "Repositories the lab runs and ships in public. Status reflects the live GitHub record.",
  },
  {
    key: "books",
    title: "Published books",
    body: "Published titles on Amazon alongside the open-access collection in smf-works-books.",
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="bg-rd-masthead relative overflow-hidden border-b border-forge-border px-6 pt-36 pb-16">
        <div className="bg-rd-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow tone="cyan">Public Catalog</Eyebrow>
            <span className="mb-5 rounded-full border border-forge-border-strong bg-forge-surface-elevated/80 px-3.5 py-1 font-mono text-xs text-text-secondary">
              {WORK_ITEMS.length} indexed entries
            </span>
          </div>
          <h1 className="font-display mb-5 text-4xl font-bold tracking-[-0.03em] text-text-primary md:text-6xl">
            Public R&amp;D catalog
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-muted">
            Platforms, open-source repositories, and books built by the lab.
            Daily field dispatches live at SMF Clearinghouse; this page indexes
            everything we ship in the open.
          </p>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      {GROUPS.map((group, i) => {
        const items = WORK_ITEMS.filter((item) => item.group === group.key);
        const isRepos = group.key === "repos";
        return (
          <section key={group.key} className="relative bg-forge-navy px-6 py-16">
            {i > 0 ? <div className="mb-16"><Hairline /></div> : null}
            <div className="mx-auto max-w-6xl">
              <SectionIntro
                eyebrow={String(i + 1).padStart(2, "0")}
                title={group.title}
                body={group.body}
                align="left"
                tone={isRepos ? "cyan" : "ember"}
              />
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {items.map((item) => (
                  <SurfaceCard
                    key={`${group.key}-${item.name}`}
                    href={item.href}
                    tone={isRepos ? "cyan" : "copper"}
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
                        <span className="font-mono text-xs text-text-dim">
                          {item.tagline}
                        </span>
                      </div>
                      <span
                        className="font-mono text-xs text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>
                    <h2
                      className={`mb-2 text-xl font-semibold text-text-primary transition-colors ${
                        isRepos
                          ? "font-mono group-hover:text-data-cyan"
                          : "font-display group-hover:text-forge-ember-bright"
                      }`}
                    >
                      {item.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-text-muted">
                      {item.description}
                    </p>
                  </SurfaceCard>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
