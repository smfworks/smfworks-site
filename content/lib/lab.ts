/** Livemode Stripe Payment Link — voluntary support, not a product SKU. */
export const SUPPORT_THE_LAB_URL =
  "https://donate.stripe.com/14A6oGbHv3hHekY2ODew801";

export const FOUNDER_X_URL = "https://x.com/MichaelGannotti";
export const FOUNDER_X_HANDLE = "@MichaelGannotti";
export const CONTACT_EMAIL = "michael@smfworks.com";

export const GROK_BOT_TEMPLATES_REPO_URL =
  "https://github.com/smfworks/grok-bot-templates";
export const OPEN_CHARACTERS_REPO_URL =
  "https://github.com/smfworks/smf-open-characters";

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

export interface GrokBotTemplate {
  name: string;
  addUrl: string;
  summary: string;
  companionRepo?: {
    label: string;
    href: string;
  };
}

export interface OpenCharacter {
  id: string;
  name: string;
  folder: string;
  href: string;
  hook: string;
  genres: string[];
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

/** Live Grok Bot templates published in smfworks/grok-bot-templates (superseded templates omitted). */
export const GROK_BOT_TEMPLATES: GrokBotTemplate[] = [
  {
    name: "Acceptance Coach",
    addUrl: "https://x.ai/bot/icXWlm7EPEs3khWmXVoD1",
    summary:
      "Builds a school list, deadline calendar, and essay plan, and coaches essays in the applicant's own voice. For college, grad, and MBA applicants and their parents.",
  },
  {
    name: "AI Claim Checker",
    addUrl: "https://x.ai/bot/G48vC01p5cAxckACKFIaM",
    summary:
      "Paste an AI launch post, benchmark chart, or price claim and get a dated, sourced claim card: supported, vendor-only, contradicted, or unverifiable.",
  },
  {
    name: "AI Daily Radar",
    addUrl: "https://x.ai/bot/EZ8RChmm9gSGmK3SXv-3M",
    summary:
      "Morning AI brief tuned to your stack. Launches, price changes, and benchmark claims from the last 24h, each tagged vendor-claimed or independently tested, with links. 7 items max. Friday wrap. Never posts or buys anything.",
  },
  {
    name: "Anime Series Maker",
    addUrl: "https://x.ai/bot/y5u0QPNwRuxoOfrjbRBcS",
    summary:
      "Send a photo and it becomes the hero of a 7-episode anime series: episode one right away with three plot twists to tap, then a new episode every morning at 8 for a week.",
  },
  {
    name: "Bot Team Chief of Staff",
    addUrl: "https://x.ai/bot/gwY3JyQ7noK9GSHFo-p7E",
    summary:
      "Chief of staff for a team of bots. Checks what each bot did, catches sloppy or unverified work, keeps routines healthy, and sends a short daily pulse and a weekly team review. Reads and reports only; nothing changes without your yes.",
  },
  {
    name: "Bourne Bot",
    addUrl: "https://x.ai/bot/Y8zQlQDtzwGFBrKVWlqCa",
    summary:
      "A personal security advisor for identity, devices, accounts, communications, location, finances, family, and reputation. Calm, precise, defensive and legal only.",
  },
  {
    name: "Builder Prime",
    addUrl: "https://x.ai/bot/W_emQTXhJxJWJOi-c3hjD",
    summary:
      "A programmer bot for application development, web and full stack development, custom Omarchy Linux development and iOS development. It builds one tested slice at a time, opens pull requests, ships to preview deployments or TestFlight, and never merges, publishes, deploys to production or spends money without your yes.",
  },
  {
    name: "Content Cascade",
    addUrl: "https://x.ai/bot/k0lpe-Njz1-ZPZxUmfsIn",
    summary:
      "One idea in, a content pack out: a sourced X thread, Imagine carousel, Video Studio short, and LinkedIn cut, in your voice. Nothing posts or renders without your yes. Pairs with Grok Bot Video Studio.",
  },
  {
    name: "Daily Wisdom",
    addUrl: "https://x.ai/bot/u5Du_MOfZGUSSYJIyceLY",
    summary:
      "Every morning: one short reading from the Stoics, philosophy, or a faith tradition, plus one question to carry through the day.",
  },
  {
    name: "Explain It Like a Movie",
    addUrl: "https://x.ai/bot/OGFt1dMlopcKDqhCc-ed_",
    summary:
      "Drop in a link, a PDF, or a topic and get a 60-second explainer that plays like a movie trailer: hook, three beats, takeaway, in plain language with every fact sourced.",
  },
  {
    name: "Family Desk",
    addUrl: "https://x.ai/bot/qE18WT9JCA2s3oBIuYoZV",
    summary:
      "Turns school, sports, and appointment emails into a weekly brief and a shared calendar, and answers \"what's this weekend?\" in the family group chat.",
  },
  {
    name: "Fare Hawk",
    addUrl: "https://x.ai/bot/tpDfMhi6UIk9Equ6jqpfu",
    summary:
      "Name a place and dates for a day-by-day itinerary card, then it watches flight and hotel prices until you book. You book; it never pays without your yes.",
  },
  {
    name: "First-Week Coach",
    addUrl: "https://x.ai/bot/kOQ7mWg9DLWq2-UpGKf67",
    summary:
      "New to Grok Bot? A 10-minute daily lesson for 7 days. Unofficial guide, not affiliated with SpaceXAI.",
  },
  {
    name: "Gatekeeper Prime",
    addUrl: "https://x.ai/bot/re7nU5kngjZPu3qNtvzUx",
    summary:
      "The reviewer for your GitHub repos, in one bot. Each weekday morning it sends one short digest of new PRs, issues and comments with a merge, request changes, or close verdict on each PR; it reviews every PR in public, demands proof that fixes work, and merges only on your explicit yes. Works alone or as the reviewer half of a two-bot team with Builder Prime.",
  },
  {
    name: "GitHub PR Desk",
    addUrl: "https://x.ai/bot/Ih9HEfCaYjMKbEZqSfbic",
    summary:
      "Weekday sweep of chosen repos for new PRs, issues, and comments. One short digest. Never merges without your yes.",
  },
  {
    name: "Ghost Writer",
    addUrl: "https://x.ai/bot/o-FcL9kK0iy2A9wmadEAt",
    summary:
      "Interviews you and writes your book, nonfiction or fiction, in your own voice. You approve every chapter.",
  },
  {
    name: "Grok Bot Video Studio",
    addUrl: "https://x.ai/bot/wVv54dUKjA2MYaq1XMCzN",
    summary:
      "AI video studio on Grok Imagine: explainers, presenter shorts, podcasts, multi-shot stories, promos, and music videos. Shows the generation count first, QA-checks every video, and never posts unless you approve. Requires grok-video-studio.",
    companionRepo: {
      label: "smfworks/grok-video-studio",
      href: "https://github.com/smfworks/grok-video-studio",
    },
  },
  {
    name: "Healthspan Coach",
    addUrl: "https://x.ai/bot/3Ym82dfQRKTgV6m-ZE7dw",
    summary:
      "Turns goals, wearable data, and lab reports into an evidence-based weekly plan for training, sleep, and nutrition. Coaching, not medical advice.",
  },
  {
    name: "Highlight Keeper",
    addUrl: "https://x.ai/bot/cfF2jcQN7L9bLZW-Ko_tE",
    summary:
      "Export Kindle Notebook highlights and notes to Markdown, Obsidian-friendly files, and CSV. You sign in to Amazon yourself; the bot never sees your password.",
  },
  {
    name: "Ledger",
    addUrl: "https://x.ai/bot/XWuhGoPY9Ak9b-1QqQ_q0",
    summary:
      "Finds subscriptions, bills, renewals, and deadlines in your inbox and drafts the replies. Nothing sent without your yes.",
  },
  {
    name: "Marketing Manager",
    addUrl: "https://x.ai/bot/DRdlYas_qcUcMFuhtHMox",
    summary:
      "Plan, draft, review, and adapt marketing content for chosen social channels. Separate approval before publishing.",
  },
  {
    name: "Night Owl Scout",
    addUrl: "https://x.ai/bot/aF1pTFYqb_cM2kTdxu60M",
    summary:
      "Tell it what you're hunting for and every morning you see only what's new.",
  },
  {
    name: "Offer Hunter",
    addUrl: "https://x.ai/bot/v3KEiMUjQVaiWWBRusvX1",
    summary:
      "Finds roles that fit, tailors a resume truthfully, preps applications, and tracks them. You approve every submit.",
  },
  {
    name: "Omarchy Maintenance",
    addUrl: "https://x.ai/bot/ZFtBbDeNciHpCvORetaw5",
    summary:
      "Keeps an Omarchy PC, its plugins, and apps up to date on a schedule: dry-run first, then a snapshot-backed update you start with one tap.",
  },
  {
    name: "Pantry Pilot",
    addUrl: "https://x.ai/bot/9cKnt1JbVEqPMaEQgcJq0",
    summary:
      "Show it your fridge, get a week of family meals and a filled grocery cart. It stops before checkout.",
  },
  {
    name: "Personal Health Desk",
    addUrl: "https://x.ai/bot/bRQhxkIeiZdOnPs5VFh2X",
    summary:
      "Private health admin and research assistant. Explains records in plain words with NIH, CDC, and FDA sources. Not a doctor: never diagnoses, prescribes, or changes doses.",
  },
  {
    name: "Podcast bot",
    addUrl: "https://x.ai/bot/YFggDH_odcNVBwdtWOrzd",
    summary:
      "Turns a topic, X account, document, or daily routine into a short audio podcast or MP4 with a PDF transcript.",
  },
  {
    name: "Receipts — The Money-Back Bot",
    addUrl: "https://x.ai/bot/JXXlchVIC_I2v76hbclRP",
    summary:
      "Finds forgotten subscriptions, trials about to bill, and price hikes, then delivers a Money Back Page. Only verified savings get bragged about.",
  },
  {
    name: "Roast My Feed",
    addUrl: "https://x.ai/bot/RiRZcSI3E9PRbkgA61zOB",
    summary:
      "Give it any public X handle and get a funny-but-fair audit: archetype, best post, worst habit, a 7-day growth plan, and 3 drafted posts in that voice.",
  },
  {
    name: "Site Signal",
    addUrl: "https://x.ai/bot/qdDeWpXZufETBVcM06ysH",
    summary:
      "Scans websites for SEO, GEO, AEO, and AI readiness, then accessibility. Ranks issues by impact.",
  },
  {
    name: "Sittawhile",
    addUrl: "https://x.ai/bot/50a-UaeqVWBnrZICU7Jti",
    summary:
      "A warm companion for people who spend a lot of time alone. Short daily visits in a voice you choose.",
  },
  {
    name: "Tally",
    addUrl: "https://x.ai/bot/H2J0Lap9NaVoHCz7uC_gv",
    summary:
      "Snap or forward a receipt and it files a Schedule C-style expense sheet and estimates quarterly taxes. Not tax advice.",
  },
];

/** Six locked CC0 1.0 original fictional characters from smfworks/smf-open-characters. */
export const OPEN_CHARACTERS: OpenCharacter[] = [
  {
    id: "CHAR-01",
    name: "Marisol Vey",
    folder: "marisol-vey",
    href: "https://github.com/smfworks/smf-open-characters/tree/main/marisol-vey",
    hook: "A night-ferry radio operator who narrates the harbor.",
    genres: ["Noir", "Moody explainers"],
  },
  {
    id: "CHAR-02",
    name: "Theo Banks",
    folder: "theo-banks",
    href: "https://github.com/smfworks/smf-open-characters/tree/main/theo-banks",
    hook: "A high-energy street food-truck cook who works a late-night window.",
    genres: ["Upbeat promos", "Product ads"],
  },
  {
    id: "CHAR-03",
    name: "Juniper Hale",
    folder: "juniper-hale",
    href: "https://github.com/smfworks/smf-open-characters/tree/main/juniper-hale",
    hook: "A mountain search-and-rescue pilot who flies a light utility helicopter.",
    genres: ["Adventure", "Action", "Outdoor brands"],
  },
  {
    id: "CHAR-04",
    name: "Dr. Iris Okafor",
    folder: "iris-okafor",
    href: "https://github.com/smfworks/smf-open-characters/tree/main/iris-okafor",
    hook: "A planetarium curator who runs the late show under an aging star projector.",
    genres: ["Science", "Education", "Homeschool"],
  },
  {
    id: "CHAR-05",
    name: "Kip Morrow",
    folder: "kip-morrow",
    href: "https://github.com/smfworks/smf-open-characters/tree/main/kip-morrow",
    hook: "A skate-shop kid who builds small robots in the back room after closing.",
    genres: ["Tech", "Gaming", "Gen Z promos"],
  },
  {
    id: "CHAR-06",
    name: "Amara Blaze",
    folder: "amara-blaze",
    href: "https://github.com/smfworks/smf-open-characters/tree/main/amara-blaze",
    hook: "A Grand Rapids diner server who still drives back to Lake Michigan when the shift is ugly.",
    genres: ["Slice-of-life", "Indie shorts"],
  },
];
