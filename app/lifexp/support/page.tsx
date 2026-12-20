import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "LifeXP Support | SMF Works";
const description =
  "Help and answers for the LifeXP real-life RPG app for iPhone by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/lifexp/support" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/lifexp/support",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

const faqs: { q: string; a: string }[] = [
  {
    q: "How do I play?",
    a: "Roll your character, then complete real-life quests on the Today screen. Each quest you finish earns XP for one of your skill trees, levels up your hero, and chips away at the Daily Boss.",
  },
  {
    q: "How do playable quests work?",
    a: "Tap a quest on Today to open Quest Play. Depending on the quest you get a focus timer, a journal pad, a sketch canvas, or a button to play it in an app you connected. Finish the session to claim the XP.",
  },
  {
    q: "How do I choose which app a quest opens?",
    a: "Open Settings, then Connected Apps, and pick an app for each category, or keep In-App. If an app is not installed, LifeXP opens its website instead.",
  },
  {
    q: "How do I share my progress?",
    a: "Use the Share button in Quest Play, in the Quest Log, or after you finish a quest. You can edit the caption, and private quest names and journal text stay off the card unless you turn them on.",
  },
  {
    q: "Does my progress sync between devices?",
    a: "Yes, when you are signed in to iCloud. LifeXP syncs to your own private iCloud database. Without iCloud, your progress stays on your device.",
  },
  {
    q: "What does LifeXP Pro include?",
    a: "Pro adds unlimited active quests, full activity history, all share card styles, advanced insights, and rich quest templates and themes. Pro never boosts XP.",
  },
  {
    q: "How do I restore my purchases?",
    a: "Open Settings in LifeXP and tap Restore Purchases. Make sure you are signed in with the Apple Account you used to subscribe.",
  },
  {
    q: "How do I cancel or get a refund?",
    a: "Apple handles all subscriptions and refunds. You can cancel in iOS Settings under your Apple Account, then Subscriptions, and request a refund at reportaproblem.apple.com.",
  },
];

export default function LifeXPSupportPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          LifeXP Support
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          LifeXP is a real-life RPG and daily quest app for iPhone from SMF
          Works. Answers to common questions are below.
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
              <a href="/lifexp/privacy" className={linkClass}>
                LifeXP Privacy Policy
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
