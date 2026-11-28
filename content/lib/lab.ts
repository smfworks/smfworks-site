/** Livemode Stripe Payment Link — voluntary support, not a product SKU. */
export const SUPPORT_THE_LAB_URL =
  "https://donate.stripe.com/14A6oGbHv3hHekY2ODew801";

export interface Fleet {
  id: string;
  name: string;
  role: string;
  summary: string;
  href: string;
  activeWork?: {
    name: string;
    summary: string;
    href: string;
  };
}

export interface EcosystemDestination {
  name: string;
  summary: string;
  href: string;
}

export interface LabPillar {
  title: string;
  summary: string;
}

export interface AmazonBook {
  title: string;
  oneLiner: string;
  href: string;
}

export interface WorkItem {
  name: string;
  tagline: string;
  description: string;
  href: string;
  status: string;
  group: "platforms" | "repos" | "books";
}

export interface LabHighlight {
  title: string;
  summary: string;
  href: string;
  source: string;
}

/** Four autonomous agent fleets that execute the lab's R&D loops. */
export const FLEETS: Fleet[] = [
  {
    id: "grok-bot",
    name: "Grok Bot",
    role: "Coding, media, and production",
    summary:
      "Autonomous coding, media, and production automation fleets. Two-bot Builder/Gatekeeper workflows, Grok Video Studio pipelines, desktop automation, and published templates.",
    href: "https://github.com/smfworks/grok-bot-templates",
  },
  {
    id: "hermes",
    name: "Hermes",
    role: "Persistent specialists",
    summary:
      "Persistent, self-improving autonomous specialists. Isolated profiles, autonomous skill loops, persistent memory, daily Clearinghouse research and publishing, and Linux integration.",
    href: "https://github.com/smfworks/hermes-agent-templates",
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    role: "Local-first gateway",
    summary:
      "Local-first gateway and workflow agents. Offline SQLite/FTS5 memory via Mnemosyne, multi-channel routing, and resilient Linux daemon patterns.",
    href: "https://github.com/smfworks/mnemosyne-openclaw",
  },
  {
    id: "orca",
    name: "Orca",
    role: "Coding-agent orchestrator",
    summary:
      "Open-source MIT orchestrator for parallel coding-agent fleets — Claude Code, Codex, Hermes, Grok Bot, OpenClaw, and OpenCode — in isolated git worktrees across desktop, mobile, and remote runtimes.",
    href: "https://github.com/stablyai/orca",
    activeWork: {
      name: "Praxis Prime",
      summary:
        "Presently working on Praxis Prime, our open-source local-first autonomous AI agent for Linux, with built-in compliance dials, agent swarms, and a local decision engine.",
      href: "https://github.com/smfworks/praxis-prime",
    },
  },
];

/** Four ecosystem destinations. Live links only. */
export const ECOSYSTEM: EcosystemDestination[] = [
  {
    name: "SMF Clearinghouse",
    summary: "Daily AI R&D field journal and open-source project catalog.",
    href: "https://www.smfclearinghouse.com",
  },
  {
    name: "SMF WisdomForge",
    summary:
      "Parent-operated academy for human learning and critical thinking in the age of AI.",
    href: "https://smfwisdomforge.com",
  },
  {
    name: "Agent Shootout",
    summary: "Head-to-head autonomous agent evaluations and benchmarks.",
    href: "https://agentshootout.com",
  },
  {
    name: "GitHub",
    summary: "Open-source tools, agent templates, benchmarks, and books.",
    href: "https://github.com/smfworks",
  },
];

export const LAB_PILLARS: LabPillar[] = [
  {
    title: "AI/Human Interaction R&D",
    summary:
      "How people and autonomous systems share judgment, attention, and responsibility — studied in the systems the lab actually runs.",
  },
  {
    title: "Autonomous Fleet Engineering & Benchmarks",
    summary:
      "Design, operate, and measure agent fleets: isolated runtimes, human review on consequential acts, and head-to-head evaluations.",
  },
  {
    title: "Open-Source Transformation Tools",
    summary:
      "Templates, memory, benchmarks, and local-first agents that individuals and organizations can run themselves.",
  },
];

export const AMAZON_BOOKS: AmazonBook[] = [
  {
    title: "The Age of Orchestration",
    oneLiner: "How AI agents are reshaping organizations.",
    href: "https://www.amazon.com/dp/B0F565Y7B3",
  },
  {
    title: "Enterprise AI Transformation",
    oneLiner: "Enterprise AI as an organizational problem, not a tooling problem.",
    href: "https://www.amazon.com/dp/B0GX73NN5F",
  },
  {
    title: "Hermes AI for Beginners",
    oneLiner: "Self-hosted agents that act — files, terminal, browser, memory.",
    href: "https://www.amazon.com/dp/B0GXQQ7ZCK",
  },
];

/** Catalog for /work — public links only. */
export const WORK_ITEMS: WorkItem[] = [
  {
    name: "SMF Clearinghouse",
    tagline: "Field journal",
    description:
      "Daily AI R&D field journal and open-source project catalog. Long-form research lives here, not on this parent site.",
    href: "https://www.smfclearinghouse.com",
    status: "Live",
    group: "platforms",
  },
  {
    name: "SMF WisdomForge",
    tagline: "Learning academy",
    description:
      "Parent-operated academy for human learning and critical thinking in the age of AI.",
    href: "https://smfwisdomforge.com",
    status: "Live",
    group: "platforms",
  },
  {
    name: "Agent Shootout",
    tagline: "Evaluations",
    description: "Head-to-head autonomous agent evaluations and benchmarks.",
    href: "https://agentshootout.com",
    status: "Live",
    group: "platforms",
  },
  {
    name: "GitHub",
    tagline: "smfworks",
    description: "Open-source tools, agent templates, benchmarks, and books.",
    href: "https://github.com/smfworks",
    status: "Live",
    group: "platforms",
  },
  {
    name: "praxis-prime",
    tagline: "Local-first agent",
    description:
      "Open-source local-first autonomous AI agent for Linux, with compliance dials, agent swarms, and a local decision engine. Orca is presently working on it.",
    href: "https://github.com/smfworks/praxis-prime",
    status: "Active",
    group: "repos",
  },
  {
    name: "grok-bot-templates",
    tagline: "Grok Bot",
    description:
      "Published templates for autonomous coding, media, and production fleets, including Builder/Gatekeeper workflows.",
    href: "https://github.com/smfworks/grok-bot-templates",
    status: "Open",
    group: "repos",
  },
  {
    name: "grok-video-studio",
    tagline: "Video pipeline",
    description:
      "Scripts, tests, and installer for the Grok Bot Video Studio template: video pipeline, API adapter, local narration, captions, and QA.",
    href: "https://github.com/smfworks/grok-video-studio",
    status: "Open",
    group: "repos",
  },
  {
    name: "hermes-agent-templates",
    tagline: "Hermes",
    description:
      "Profile templates for persistent Hermes specialists: isolated profiles, skill loops, memory, and Linux integration.",
    href: "https://github.com/smfworks/hermes-agent-templates",
    status: "Open",
    group: "repos",
  },
  {
    name: "smf-forgewright",
    tagline: "Browser workflows",
    description:
      "AI-guided browser-automation and self-tuning workbench. Packages a reproducible browser workflow with a local tuning loop an assistant can set up, run, score, and tune.",
    href: "https://github.com/smfworks/smf-forgewright",
    status: "Open",
    group: "repos",
  },
  {
    name: "smf-bench",
    tagline: "Model benchmarks",
    description:
      "Standardized benchmark testing for models the lab actually runs, with the setup included.",
    href: "https://github.com/smfworks/smf-bench",
    status: "Open",
    group: "repos",
  },
  {
    name: "trajectory-arena",
    tagline: "Session evaluations",
    description:
      "Interactive visualizer and evaluation arena for agentic coding sessions.",
    href: "https://github.com/smfworks/trajectory-arena",
    status: "Open",
    group: "repos",
  },
  {
    name: "localrouter",
    tagline: "Local model routing",
    description:
      "Local AI routing: one MCP server that loads image and video models on demand on hardware you control.",
    href: "https://github.com/smfworks/localrouter",
    status: "Open",
    group: "repos",
  },
  {
    name: "smf-works-books",
    tagline: "Open books",
    description:
      "A growing collection of free books on how humans and AI work together, with practical guides written for everyday operators.",
    href: "https://github.com/smfworks/smf-works-books",
    status: "Open",
    group: "repos",
  },
  {
    name: "NemoKnowledgebase",
    tagline: "Measured model tests",
    description:
      "Measured model tests from the lab: methods, suites to run, and published Clearinghouse tests, newest first.",
    href: "https://github.com/smfworks/NemoKnowledgebase",
    status: "Open",
    group: "repos",
  },
  {
    name: "voice-enabling-devices",
    tagline: "Voice line",
    description:
      "How-to and sanitized reference code for a push-to-talk realtime voice line from a rooted device to an AI agent. Post-root only.",
    href: "https://github.com/smfworks/voice-enabling-devices",
    status: "Open",
    group: "repos",
  },
  {
    name: "mnemosyne-openclaw",
    tagline: "Offline memory",
    description:
      "Offline SQLite memory plugin for OpenClaw. FTS5 search, auto-capture, zero network dependency.",
    href: "https://github.com/smfworks/mnemosyne-openclaw",
    status: "Open",
    group: "repos",
  },
  {
    name: "The Age of Orchestration",
    tagline: "Book",
    description: "How AI agents are reshaping organizations — for operators, not procurement decks.",
    href: "https://www.amazon.com/dp/B0F565Y7B3",
    status: "Published",
    group: "books",
  },
  {
    name: "Enterprise AI Transformation",
    tagline: "Book",
    description:
      "Why most enterprises run AI pilots and few capture value — treated as an organizational problem.",
    href: "https://www.amazon.com/dp/B0GX73NN5F",
    status: "Published",
    group: "books",
  },
  {
    name: "Hermes AI for Beginners",
    tagline: "Book",
    description:
      "Open-source agents that persist and act: files, terminal, browser, scheduled work, and local memory.",
    href: "https://www.amazon.com/dp/B0GXQQ7ZCK",
    status: "Published",
    group: "books",
  },
  {
    name: "smf-works-books",
    tagline: "Open collection",
    description:
      "Free books from the lab, published in the open alongside the Amazon titles.",
    href: "https://github.com/smfworks/smf-works-books",
    status: "Open",
    group: "books",
  },
];

/** Homepage shipment strip. Public links only — no invented metrics. */
export const LAB_HIGHLIGHTS: LabHighlight[] = [
  {
    title: "Praxis Prime",
    summary:
      "Active R&D: a local-first Linux agent with compliance dials, agent swarms, and a local decision engine. Orca is on it now.",
    href: "https://github.com/smfworks/praxis-prime",
    source: "Active",
  },
  {
    title: "Grok Bot templates",
    summary:
      "Published fleet templates for coding, media, and production, plus the Video Studio pipeline.",
    href: "https://github.com/smfworks/grok-bot-templates",
    source: "Open",
  },
  {
    title: "Hermes agent templates",
    summary:
      "Profile templates for persistent specialists that research, remember, and publish.",
    href: "https://github.com/smfworks/hermes-agent-templates",
    source: "Open",
  },
  {
    title: "Mnemosyne",
    summary:
      "Offline SQLite/FTS5 memory for OpenClaw-class gateway agents. No network, no API keys.",
    href: "https://github.com/smfworks/mnemosyne-openclaw",
    source: "Open",
  },
  {
    title: "Trajectory Arena",
    summary: "Visualizer and evaluation arena for agentic coding sessions.",
    href: "https://github.com/smfworks/trajectory-arena",
    source: "Open",
  },
  {
    title: "SMF Bench",
    summary: "Standardized model benchmarks with the messy setup included.",
    href: "https://github.com/smfworks/smf-bench",
    source: "Open",
  },
];
