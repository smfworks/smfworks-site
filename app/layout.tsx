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
    default: "SMF Works: human-AI research lab for autonomous agents",
    template: "%s | SMF Works",
  },
  description:
    "SMF Works is a human-AI research lab and project led by Michael Gannotti. Results publish at SMF Clearinghouse, SMF WisdomForge, and Agent Shootout.",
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
  openGraph: {
    title: "SMF Works: human-AI research lab for autonomous agents",
    description:
      "SMF Works is a human-AI research lab and project led by Michael Gannotti. Results publish at SMF Clearinghouse, SMF WisdomForge, and Agent Shootout.",
    url: "https://smfworks.com",
    siteName: "SMF Works",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://smfworks.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SMF Works, a human-AI research lab and project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMF Works: human-AI research lab for autonomous agents",
    description:
      "SMF Works is a human-AI research lab and project led by Michael Gannotti. Results publish at SMF Clearinghouse, SMF WisdomForge, and Agent Shootout.",
    images: ["https://smfworks.com/og-image.jpg"],
    creator: "@MichaelGannotti",
    site: "@MichaelGannotti",
  },
  metadataBase: new URL("https://smfworks.com"),
  verification: {
    google: "PHo6OlaY6yCOdxkxkgEdOHNOybiFvSP8Y8A6Ou1DYOg",
  },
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
      </head>
      <body className="min-h-full flex flex-col bg-forge-navy text-text-primary antialiased font-body selection:bg-forge-ember/25 selection:text-text-primary">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
