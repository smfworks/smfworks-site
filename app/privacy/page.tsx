import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | SMF Works" },
  description:
    "Privacy notice for smfworks.com. Contact is email only. The site uses Google Analytics.",
  alternates: { canonical: "https://smfworks.com/privacy" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | SMF Works",
    description:
      "Privacy notice for smfworks.com. Contact is email only. The site uses Google Analytics.",
    url: "https://smfworks.com/privacy",
    siteName: "SMF Works",
    type: "website",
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
    title: "Privacy Policy | SMF Works",
    description:
      "Privacy notice for smfworks.com. Contact is email only. The site uses Google Analytics.",
    images: ["https://smfworks.com/og-image.jpg"],
  },
};

export default function PrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          Privacy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Last updated: November 29, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            SMF Works is an AI R&amp;D project lab. This page is the privacy
            notice for https://smfworks.com.
          </p>
          <p>
            This site does not use a contact form. To write the lab, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p>
            The site loads Google Analytics (G-PWCP8SEN62) and may set cookies
            to measure aggregate visits. We do not sell personal information.
          </p>
          <p>
            Questions about this notice: {CONTACT_EMAIL}.
          </p>
        </div>
      </div>
    </article>
  );
}
