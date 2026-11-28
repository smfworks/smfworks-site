import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SMF Works | AI R&D Project Lab",
    template: "%s | SMF Works",
  },
  description:
    "SMF Works is an AI R&D project lab focused on AI and human interaction, and on personal and organizational transformation in the age of autonomous AI.",
  keywords: [
    "AI R&D lab",
    "AI human interaction",
    "organizational transformation",
    "autonomous agents",
    "Grok Bot",
    "Hermes agent",
    "OpenClaw",
    "Orca",
    "Praxis Prime",
    "SMF Works",
    "SMF Clearinghouse",
  ],
  authors: [{ name: "SMF Works", url: "https://smfworks.com" }],
  creator: "SMF Works",
  publisher: "SMF Works",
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
    title: "SMF Works | AI R&D Project Lab",
    description:
      "An AI R&D project lab at the intersection of AI and human interaction, and personal and organizational transformation in the age of autonomous AI.",
    url: "https://smfworks.com",
    siteName: "SMF Works",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://smfworks.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SMF Works — AI R&D Project Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMF Works | AI R&D Project Lab",
    description:
      "AI R&D on human interaction and transformation in the age of autonomous AI. Four agent fleets. Open tools.",
    images: ["https://smfworks.com/og-image.jpg"],
    creator: "@MichaelGannotti",
    site: "@MichaelGannotti",
  },
  alternates: {
    canonical: "https://smfworks.com",
  },
  metadataBase: new URL("https://smfworks.com"),
  verification: {
    google: "PHo6OlaY6yCOdxkxkgEdOHNOybiFvSP8Y8A6Ou1DYOg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://smfworks.com/#organization",
      name: "SMF Works",
      alternateName: ["SMF Works", "SMF Works AI R&D Project Lab"],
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
      email: "michael@smfworks.com",
      founder: {
        "@id": "https://smfworks.com/#founder",
      },
      employee: {
        "@id": "https://smfworks.com/#coo",
      },
    },
    {
      "@type": "Person",
      "@id": "https://smfworks.com/#founder",
      name: "Michael Gannotti",
      jobTitle: "Founder / Principal AI",
      worksFor: {
        "@id": "https://smfworks.com/#organization",
      },
      url: "https://smfworks.com/about",
      sameAs: ["https://x.com/MichaelGannotti"],
      description:
        "Founder and Principal AI at SMF Works. Sets direction, architecture, and governance for an AI R&D project lab.",
      knowsAbout: [
        "Artificial Intelligence",
        "Autonomous AI Agents",
        "AI Architecture",
        "Human-AI Interaction",
        "Organizational Transformation",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://smfworks.com/#coo",
      name: "Mary Gannotti",
      jobTitle: "COO",
      worksFor: {
        "@id": "https://smfworks.com/#organization",
      },
      url: "https://smfworks.com/about",
      description:
        "Chief Operating Officer at SMF Works. Holds operating discipline for the AI R&D project lab.",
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
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is SMF Works?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SMF Works is an AI R&D project lab focused on AI and human interaction, and on personal and organizational transformation in the age of autonomous AI. Humans set direction, architecture, and governance. Autonomous agent fleets execute the research, engineering, benchmarking, and publishing loops.",
      },
    },
    {
      "@type": "Question",
      name: "Who leads the lab?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Gannotti is Founder and Principal AI. Mary Gannotti is COO. They set direction and governance. The fleets do not.",
      },
    },
    {
      "@type": "Question",
      name: "What fleets does the lab run?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Four fleets: Grok Bot for coding, media, and production; Hermes for persistent self-improving specialists; OpenClaw for local-first gateway and workflow agents; and Orca, an open-source orchestrator for parallel coding-agent fleets. Orca is presently working on Praxis Prime.",
      },
    },
    {
      "@type": "Question",
      name: "Where does the lab publish?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Daily research lives at SMF Clearinghouse. Human learning lives at SMF WisdomForge. Head-to-head evaluations live at Agent Shootout. Open-source tools, templates, benchmarks, and books live on GitHub under smfworks.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full ${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-forge-navy text-text-primary antialiased font-body selection:bg-forge-ember/25 selection:text-text-primary">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
