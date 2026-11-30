import type { Metadata } from "next";
import Button from "@/components/shared/Button";
import LabTopology from "@/components/shared/LabTopology";
import SupportCta from "@/components/shared/SupportCta";
import { Hairline, SectionIntro, SurfaceCard } from "@/components/shared/LabUI";
import {
  CONTACT_EMAIL,
  ECOSYSTEM,
  FOUNDER_X_HANDLE,
  FOUNDER_X_URL,
} from "@/content/lib/lab";

const PAGE_TITLE = "SMF Works: human-AI research lab for autonomous agents";
const PAGE_DESCRIPTION =
  "SMF Works is a human-AI research lab and project led by Michael Gannotti. Results publish at SMF Clearinghouse, SMF WisdomForge, and Agent Shootout.";
const OG_IMAGE = {
  url: "https://smfworks.com/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "SMF Works, a human-AI research lab and project",
} as const;
const HOME_UPDATED = "November 30, 2026";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "https://smfworks.com" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://smfworks.com",
    siteName: "SMF Works",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const FLEET_LINES = [
  {
    name: "Grok Bot",
    line: "Coding, media, and production.",
  },
  {
    name: "Hermes",
    line: "Persistent, self-improving specialists.",
  },
  {
    name: "OpenClaw",
    line: "Local-first gateway and workflow agents.",
  },
  {
    name: "Orca",
    line: "Open-source orchestrator for parallel coding-agent fleets. Presently working on Praxis Prime.",
  },
];

const FAQ = [
  {
    question: "What is SMF Works?",
    answer:
      "SMF Works is an AI R&D project lab focused on AI and human interaction, and on personal and organizational transformation in the age of autonomous AI. Humans set direction, architecture, and governance. Autonomous agent fleets execute the research, engineering, benchmarking, and publishing loops.",
  },
  {
    question: "Who leads the lab?",
    answer:
      "Michael Gannotti is Founder. He sets direction and governance. The fleets do not.",
  },
  {
    question: "What fleets does the lab run?",
    answer:
      "Four fleets: Grok Bot for coding, media, and production; Hermes for persistent self-improving specialists; OpenClaw for local-first gateway and workflow agents; and Orca, an open-source orchestrator for parallel coding-agent fleets. Orca is presently working on Praxis Prime.",
  },
  {
    question: "Where does the lab publish?",
    answer:
      "Daily research lives at SMF Clearinghouse. Human learning lives at SMF WisdomForge. Head-to-head evaluations live at Agent Shootout. Open-source tools, templates, benchmarks, and books live on GitHub under smfworks.",
  },
  {
    question: "Is SMF Works a company?",
    answer:
      "No. SMF Works is a human-AI research lab and project. It does not sell products or services. Its research is published at SMF Clearinghouse, SMF WisdomForge, Agent Shootout, and on GitHub.",
  },
];

const SELECTED_RESEARCH = [
  {
    date: "November 27, 2026",
    title: "Agent Shootout leaderboard",
    line: "10 shootouts scored. The latest is the November 27 holiday-flying check.",
    href: "https://agentshootout.com/leaderboard/",
  },
  {
    date: "November 20, 2026",
    title: "SMF Works books",
    line: "Public collection in the smf-works-books repository.",
    href: "https://github.com/smfworks/smf-works-books",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ResearchOrganization"],
      "@id": "https://smfworks.com/#organization",
      name: "SMF Works",
      alternateName: ["SMF Works", PAGE_TITLE],
      url: "https://smfworks.com",
      logo: "https://smfworks.com/smf-logo.png",
      image: "https://smfworks.com/og-image.jpg",
      description:
        "An AI R&D project lab focused on AI and human interaction, and on personal and organizational transformation in the age of autonomous AI.",
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      sameAs: [
        "https://x.com/MichaelGannotti",
        "https://github.com/smfworks",
        "https://www.linkedin.com/in/mikegannotti",
      ],
      email: CONTACT_EMAIL,
      founder: {
        "@id": "https://smfworks.com/#founder",
      },
    },
    {
      "@type": "Person",
      "@id": "https://smfworks.com/#founder",
      name: "Michael Gannotti",
      jobTitle: "Founder",
      worksFor: {
        "@id": "https://smfworks.com/#organization",
      },
      url: "https://smfworks.com/#founder",
      sameAs: [
        "https://x.com/MichaelGannotti",
        "https://github.com/smfworks",
        "https://www.linkedin.com/in/mikegannotti",
      ],
      description:
        "Founder of SMF Works. Sets direction, architecture, and governance for an AI R&D project lab.",
      knowsAbout: [
        "Artificial Intelligence",
        "Autonomous AI Agents",
        "AI Architecture",
        "Human-AI Interaction",
        "Organizational Transformation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://smfworks.com/#website",
      url: "https://smfworks.com",
      name: "SMF Works",
      publisher: {
        "@id": "https://smfworks.com/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.smfclearinghouse.com/#website",
      name: "SMF Clearinghouse",
      url: "https://www.smfclearinghouse.com/",
      publisher: { "@id": "https://smfworks.com/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://smfwisdomforge.com/#website",
      name: "SMF WisdomForge",
      url: "https://smfwisdomforge.com/",
      publisher: { "@id": "https://smfworks.com/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://agentshootout.com/#website",
      name: "Agent Shootout",
      url: "https://agentshootout.com/",
      publisher: { "@id": "https://smfworks.com/#organization" },
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-rd-hero relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="bg-rd-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-forge-border-strong/80 bg-forge-surface-alt/85 px-4 py-1.5 backdrop-blur-md">
                <span className="signal-pulse h-2 w-2 rounded-full bg-data-cyan" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary">
                  SMF Works · human-AI research lab for autonomous agents
                </span>
              </div>

              <h1 className="font-display text-balance bg-gradient-to-b from-[#ffffff] via-[#f1f5fb] to-[#b9c6dc] bg-clip-text text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-transparent sm:text-5xl md:text-[3.5rem]">
                Research at the intersection of human judgment and autonomous AI.
              </h1>

              <div className="hairline-signal mt-6 h-px w-36 opacity-85" aria-hidden="true" />

              <p className="text-pretty mt-6 max-w-2xl text-base leading-[1.75] text-text-muted sm:text-lg">
                {FAQ[0].answer}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button href="/#fleets" variant="secondary">
                  <span>Fleets</span>
                  <span aria-hidden="true">→</span>
                </Button>
                <Button href="/#work" variant="secondary">
                  <span>Work</span>
                  <span aria-hidden="true">→</span>
                </Button>
                <Button href={`mailto:${CONTACT_EMAIL}`} variant="primary">
                  <span>{CONTACT_EMAIL}</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LabTopology />
            </div>
          </div>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      <section id="fleets" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Fleets"
            title="Four agent fleets"
            body="Michael sets direction. The fleets execute. They do not set the mandate."
            tone="ember"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FLEET_LINES.map((fleet, idx) => (
              <SurfaceCard key={fleet.name} tone={idx === 3 ? "cyan" : "copper"}>
                <span className="mb-3 inline-block font-mono text-xs font-semibold text-data-cyan">
                  0{idx + 1}
                </span>
                <h3 className="font-display mb-2 text-2xl font-semibold tracking-[-0.02em] text-text-primary">
                  {fleet.name}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{fleet.line}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      <section id="work" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Work"
            title="Where the work lives"
            body="Outbound links only. Daily research, human learning, evaluations, and the GitHub profile."
            tone="cyan"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ECOSYSTEM.map((item) => (
              <SurfaceCard key={item.href} href={item.href} tone="cyan" className="flex flex-col">
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-data-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-data-cyan" aria-hidden="true" />
                    {domainLabel(item.href)}
                  </span>
                  <span className="font-mono text-sm text-text-dim" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <h3 className="font-display mb-2 text-2xl font-semibold tracking-[-0.02em] text-text-primary">
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.summary}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      <section id="about" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-3xl">
          <SectionIntro
            eyebrow="About"
            title="Founder"
            body="Direction, architecture, and governance stay with the founder."
            align="left"
            tone="cyan"
          />
          <SurfaceCard tone="copper">
            <div id="founder" className="scroll-mt-28">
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
              <p className="text-sm leading-relaxed text-text-muted">{FAQ[1].answer}</p>
              <div className="mt-4 border-t border-forge-border/70 pt-3.5">
                <a
                  href={FOUNDER_X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium text-forge-ember transition-colors hover:text-forge-ember-bright"
                >
                  <XIcon className="h-3.5 w-3.5" />
                  <span>X {FOUNDER_X_HANDLE}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>

      <Hairline />

      <section id="contact" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-3xl">
          <SectionIntro
            eyebrow="Contact"
            title="Write the lab"
            body="Email only. No form."
            align="left"
            tone="ember"
          />
          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${CONTACT_EMAIL}`}>
              <span>{CONTACT_EMAIL}</span>
            </Button>
            <Button href={FOUNDER_X_URL} variant="secondary">
              <XIcon className="h-4 w-4 shrink-0" />
              <span>X {FOUNDER_X_HANDLE}</span>
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      </section>

      <Hairline />

      <section id="research" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-3xl">
          <SectionIntro
            eyebrow="Research"
            title="Selected research"
            body="Outbound links only. Dates are the dates on the work, not a build time."
            align="left"
            tone="cyan"
          />
          <div className="space-y-5">
            {SELECTED_RESEARCH.map((item) => (
              <SurfaceCard key={item.href} href={item.href} tone="cyan">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-data-cyan">
                  {item.date}
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.line}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <Hairline />

      <section id="faq" className="section-padding relative scroll-mt-24 bg-forge-navy px-6">
        <div className="mx-auto max-w-3xl">
          <SectionIntro
            eyebrow="FAQ"
            title="Questions"
            align="left"
            tone="cyan"
          />
          <div className="space-y-5">
            {FAQ.map((item) => (
              <SurfaceCard key={item.question} tone="cyan">
                <h3 className="font-display mb-2 text-lg font-semibold text-text-primary">
                  {item.question}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.answer}</p>
              </SurfaceCard>
            ))}
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
            Last updated: {HOME_UPDATED}
          </p>
        </div>
      </section>

      <SupportCta />
    </>
  );
}
