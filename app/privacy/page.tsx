import type { Metadata } from "next";
import { Eyebrow } from "@/components/shared/LabUI";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "SMF Works privacy policy and data practices",
  alternates: { canonical: "https://smfworks.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-forge-navy">
      <section className="bg-rd-masthead relative overflow-hidden border-b border-forge-border px-6 pt-36 pb-16">
        <div className="bg-rd-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="bg-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Eyebrow tone="cyan">Legal</Eyebrow>
          <h1 className="font-display mb-4 text-4xl font-bold tracking-[-0.03em] text-text-primary md:text-5xl">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
            Last updated: March 20, 2026
          </p>
        </div>
        <div className="hairline-signal-subtle absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
      </section>

      <section className="section-padding relative px-6">
        <div className="mx-auto max-w-3xl">
          <div className="surface-card space-y-8 p-8 md:p-12">
            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                Overview
              </h2>
              <p className="leading-relaxed text-text-muted">
                SMF Works is committed to protecting your privacy. This Privacy
                Policy explains how we collect, use, and safeguard your
                information when you use our website and applications.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                Information We Collect
              </h2>
              <p className="mb-4 text-text-muted">
                We may collect the following types of information:
              </p>
              <ul className="list-disc space-y-2.5 pl-6 text-text-muted">
                <li>
                  <strong className="text-text-primary">Personal Information:</strong>{" "}
                  Name, email address, and contact details when you reach out through our contact form.
                </li>
                <li>
                  <strong className="text-text-primary">Usage Data:</strong>{" "}
                  Information about how you interact with our website, including pages visited, time spent, and features used.
                </li>
                <li>
                  <strong className="text-text-primary">Cookies:</strong>{" "}
                  We use cookies to enhance your browsing experience and analyze website traffic.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                How We Use Your Information
              </h2>
              <p className="mb-4 text-text-muted">
                We use the information we collect to:
              </p>
              <ul className="list-disc space-y-2.5 pl-6 text-text-muted">
                <li>Provide and maintain our website</li>
                <li>Respond to your inquiries</li>
                <li>Improve our website and public research</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                Data Storage and Security
              </h2>
              <p className="leading-relaxed text-text-muted">
                We implement appropriate technical and organizational measures
                to protect your personal data. However, no method of
                transmission over the internet or electronic storage is 100%
                secure.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                Your Rights
              </h2>
              <p className="mb-4 text-text-muted">You have the right to:</p>
              <ul className="list-disc space-y-2.5 pl-6 text-text-muted">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Withdraw consent for data processing</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                Contact Us
              </h2>
              <p className="mb-4 text-text-muted">
                If you have questions about this Privacy Policy or our data
                practices, please contact us:
              </p>
              <div className="rounded-xl border border-forge-border bg-forge-surface-alt p-4 font-mono text-sm text-text-secondary">
                <p>
                  <strong className="text-text-primary">Email:</strong>{" "}
                  privacy@smfworks.com
                </p>
                <p className="mt-1">
                  <strong className="text-text-primary">Website:</strong>{" "}
                  https://smfworks.com
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-text-primary">
                Changes to This Policy
              </h2>
              <p className="leading-relaxed text-text-muted">
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the &quot;Last updated&quot; date.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
