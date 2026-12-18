import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "SnapTray Privacy Policy | SMF Works";
const description =
  "Privacy policy for the SnapTray iPhone game by SMF Works. No account, no tracking, no ads, and no data collected.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/snaptray/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/snaptray/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function SnapTrayPrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          SnapTray Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 18, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            SnapTray is a packing puzzle game for iPhone, published by SMF Works.
            The short version: <strong>SMF Works does not collect, receive, or
            sell your information.</strong>
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            No account, no tracking, no ads
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>There is no account and no sign-in.</li>
            <li>The game does not track you across apps or websites.</li>
            <li>The game shows no ads.</li>
            <li>
              The game has no third-party analytics and no third-party code that
              collects data.
            </li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What stays on your device
          </h2>
          <p>
            SnapTray keeps your gameplay on your iPhone: your progress through
            the levels, your best results, your coins and boosters, the skins
            you have unlocked, your settings, and gameplay statistics the game
            records for itself. These are saved in the game&apos;s own storage
            on your device. They are not sent to SMF Works or to anyone else.
          </p>
          <p>
            Your device&apos;s normal backups, if you have them turned on, may
            include this saved game data. That is controlled by you and Apple,
            not by SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            SnapTray offers optional in-app purchases. Purchases are handled
            entirely by Apple through the App Store, using your Apple Account.
            SMF Works does not receive or store your payment details. The game
            asks Apple, on your device, which purchases you have made so it can
            unlock them, and it can ask Apple to restore them. Apple&apos;s own
            privacy policy applies to these purchases.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Sharing
          </h2>
          <p>
            When you finish a level, you can choose to share a results card.
            Nothing is shared unless you tap share and pick where it goes.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            Deleting the game removes its saved data from your device. Because
            SMF Works does not hold your information, there is nothing for us to
            look up or delete for you.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            SnapTray does not ask anyone for personal information, including
            children.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Changes to this policy
          </h2>
          <p>
            If the game changes in a way that affects your privacy, we will
            update this policy and its effective date.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Contact
          </h2>
          <p>
            Questions about this policy can be sent to SMF Works at{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className={linkClass}>
              {CONTACT_EMAIL}
            </a>
            . For help with the game, see{" "}
            <a href="/snaptray/support" className={linkClass}>
              SnapTray Support
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
