import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "SnapTray Support | SMF Works";
const description =
  "Help and frequently asked questions for the SnapTray iPhone game by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/snaptray/support" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/snaptray/support",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

const faqs: { q: string; a: string }[] = [
  {
    q: "How do I play?",
    a: "Drag the pieces into the tray and rotate them until every cell is filled. When the tray is full, the level is packed.",
  },
  {
    q: "Can I rotate every piece?",
    a: "Most pieces rotate. Heavy pieces are cast iron and will not rotate, so place them first and work around them.",
  },
  {
    q: "Why did a fragile piece crack?",
    a: "Fragile pieces crack if they are placed next to a heavy piece. Give them some space.",
  },
  {
    q: "I'm stuck. What can I do?",
    a: "Use Undo to take back a move, or use a Hint to see a placement that works. Every level is guaranteed to be solvable.",
  },
  {
    q: "How do I restore my purchases?",
    a: "Open the shop in the game and tap Restore Purchases. Make sure you are signed in with the Apple Account you used to buy them.",
  },
  {
    q: "How do I get a refund?",
    a: "Apple handles all purchases and refunds. You can request a refund at reportaproblem.apple.com.",
  },
  {
    q: "Where is my progress saved?",
    a: "Your progress is saved on your device. Deleting the game removes it.",
  },
];

export default function SnapTraySupportPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          SnapTray Support
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          SnapTray is a packing puzzle game for iPhone from SMF Works. Answers
          to common questions are below.
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-text-muted">
          {faqs.map((f) => (
            <section key={f.q}>
              <h2 className="font-display text-xl font-bold text-text-primary">
                {f.q}
              </h2>
              <p className="mt-2">{f.a}</p>
            </section>
          ))}

          <section>
            <h2 className="font-display text-xl font-bold text-text-primary">
              Contact
            </h2>
            <p className="mt-2">
              Still need help? Email SMF Works at{" "}
              <a href={"mailto:" + CONTACT_EMAIL} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              . Please include your iPhone model and iOS version.
            </p>
            <p className="mt-2">
              See also the{" "}
              <a href="/snaptray/privacy" className={linkClass}>
                SnapTray Privacy Policy
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
