import { Eyebrow } from "@/components/shared/LabUI";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <>
      <section className="bg-rd-masthead relative overflow-hidden border-b border-forge-border px-6 pt-36 pb-16">
        <div className="bg-rd-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <Eyebrow tone="cyan">Contact</Eyebrow>
          <h1 className="font-display mb-5 text-4xl font-bold tracking-[-0.03em] text-text-primary md:text-6xl">
            Write the lab
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-muted">
            Questions about our AI R&amp;D, autonomous fleets, or open-source
            work. Michael reads every message personally.
          </p>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      <section className="relative bg-forge-navy px-6 py-16 pb-24">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="surface-card p-7 md:p-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-6 md:col-span-5">
            <div className="surface-card p-7">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-data-cyan">
                Direct Channels
              </p>
              <h2 className="font-display mb-4 text-xl font-bold text-text-primary">
                Reach Michael
              </h2>
              <div className="space-y-3 text-sm">
                <p>
                  <a
                    href="mailto:michael@smfworks.com"
                    className="font-mono text-forge-ember transition-colors hover:text-forge-ember-bright hover:underline"
                  >
                    michael@smfworks.com
                  </a>
                </p>
                <p>
                  <a
                    href="https://x.com/MichaelGannotti"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-text-secondary transition-colors hover:text-data-cyan"
                  >
                    X @MichaelGannotti ↗
                  </a>
                </p>
                <p className="pt-2 font-mono text-xs text-text-dim">Pittsboro, NC</p>
              </div>
            </div>

            <div className="surface-card p-7">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-forge-ember">
                Signal
              </p>
              <h3 className="font-display mb-3 text-lg font-bold text-text-primary">
                What to expect
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-text-muted">
                <li className="flex gap-2.5">
                  <span className="text-data-cyan" aria-hidden="true">▸</span>
                  <span>A personal reply within 48 hours.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-data-cyan" aria-hidden="true">▸</span>
                  <span>This form reaches Michael directly—not a ticket queue.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-data-cyan" aria-hidden="true">▸</span>
                  <span>Daily research lives at SMF Clearinghouse; code lives on GitHub.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
