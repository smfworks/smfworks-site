import Link from "next/link";
import Image from "next/image";
import { SUPPORT_THE_LAB_URL, CONTACT_EMAIL } from "@/content/lib/lab";

const SOCIAL_LINKS = [
  {
    name: "X",
    href: "https://x.com/MichaelGannotti",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/smfworks",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.84 1.32 3.53 1.01.11-.78.42-1.32.77-1.62-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.81 5.65-5.49 5.95.43.37.82 1.1.82 2.22v3.29c0 .32.22.69.83.57C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
      </svg>
    ),
  },
];

const ECOSYSTEM = [
  { href: "https://www.smfclearinghouse.com", label: "SMF Clearinghouse" },
  { href: "https://smfwisdomforge.com", label: "SMF WisdomForge" },
  { href: "https://agentshootout.com", label: "Agent Shootout" },
  { href: "https://github.com/smfworks", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-forge-border bg-forge-navy-deep">
      <div className="hairline-signal-subtle h-px w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-96 rounded-full bg-data-cyan/6 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-56 w-80 rounded-full bg-forge-ember/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember">
              <span className="overflow-hidden rounded-lg border border-forge-border-strong/80 bg-[#0d1323] px-1.5 py-0.5">
                <Image
                  src="/smf-logo.png"
                  alt="SMF Works"
                  width={160}
                  height={119}
                  className="h-7 w-auto"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-[-0.02em] text-text-primary">
                SMF Works
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              AI R&amp;D project lab exploring human-AI interaction and personal
              and organizational transformation in the age of autonomous AI.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-forge-border bg-forge-surface-alt text-text-muted transition-all hover:border-data-cyan/50 hover:text-data-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-dim">
              Navigate
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/#fleets", label: "Fleets" },
                { href: "/#work", label: "Work" },
                { href: "/#about", label: "About" },
                { href: "/#contact", label: "Contact" },
                { href: "/privacy", label: "Privacy" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-muted transition-colors hover:text-text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-dim">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-sm">
              {ECOSYSTEM.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-text-muted transition-colors hover:text-data-cyan"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-dim">
              Lab
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SUPPORT_THE_LAB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forge-ember/40 bg-forge-ember/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-forge-ember transition-all hover:border-forge-ember/70 hover:bg-forge-ember/18 hover:text-forge-ember-bright"
                >
                  <span>Support the lab</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-text-muted transition-colors hover:text-text-primary"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/MichaelGannotti"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted transition-colors hover:text-text-primary"
                >
                  X @MichaelGannotti ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-forge-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-text-dim">
            © {new Date().getFullYear()} SMF Works. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-wide text-text-dim">
            Humans set direction. Fleets execute.
          </p>
        </div>
      </div>
    </footer>
  );
}
