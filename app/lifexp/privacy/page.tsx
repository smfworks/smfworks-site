import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "LifeXP Privacy Policy | SMF Works";
const description =
  "Privacy policy for the LifeXP iPhone app by SMF Works. No account, no tracking, no ads, and no data collected by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/lifexp/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/lifexp/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function LifeXPPrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          LifeXP Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 20, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            LifeXP is a real-life RPG and daily quest app for iPhone, published
            by SMF Works. The short version:{" "}
            <strong>
              SMF Works does not collect, receive, or sell your information.
            </strong>
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            No account, no tracking, no ads
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>There is no account and no sign-in.</li>
            <li>The app does not track you across apps or websites.</li>
            <li>The app shows no ads.</li>
            <li>
              The app has no analytics and no third-party code that collects
              data.
            </li>
            <li>The app does not ask for or use your location.</li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What stays on your device
          </h2>
          <p>
            LifeXP keeps what you create on your iPhone: your character, quests,
            XP and level history, streaks, challenges, Quest Log entries
            (including journal text and sketches), the apps you connect to
            quests, and your settings. This is saved in the app&apos;s own
            storage on your device. It is not sent to SMF Works.
          </p>
          <p>
            Your device&apos;s normal backups, if you have them turned on, may
            include this saved data. That is controlled by you and Apple, not by
            SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            iCloud sync
          </h2>
          <p>
            If you are signed in to iCloud, LifeXP syncs your data across your own
            Apple devices using your personal private iCloud database
            (iCloud.com.smfworks.lifexp). That private database is controlled by
            your Apple Account and Apple&apos;s iCloud service; SMF Works cannot
            read, access, or modify it. If you are not signed in to iCloud,
            LifeXP keeps your data only on your device.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Connected apps
          </h2>
          <p>
            You can choose apps, such as a reading or notes app, to open from a
            quest. When you tap &ldquo;Play in&rdquo; an app, LifeXP asks iOS to
            open that app or its website. LifeXP checks on your device whether a
            chosen app is installed so it can fall back to the website, and it
            remembers which app you picked. It does not read or receive any data
            from those apps. Each app you open handles your use of it under its
            own privacy policy.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Reminders
          </h2>
          <p>
            If you turn on reminders, LifeXP schedules notifications on your
            device. You can turn them off in the app or in iOS Settings.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            LifeXP offers an optional LifeXP Pro subscription. Purchases are
            handled entirely by Apple through the App Store, using your Apple
            Account. SMF Works does not receive or store your payment details.
            The app asks Apple, on your device, whether you are subscribed so it
            can unlock Pro, and it can ask Apple to restore purchases.
            Apple&apos;s own privacy policy applies to these purchases.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Sharing
          </h2>
          <p>
            You can choose to share a character sheet, challenge, level-up, or
            activity card. Nothing is shared unless you tap share and pick where
            it goes. Private quest names and journal text are left off share
            cards unless you turn them on for that card.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            You can reset LifeXP from its Settings, or delete the app to remove its
            data from your device. Data synced to your private iCloud database
            can be managed or deleted in your iCloud settings. Because SMF Works
            does not hold your information, there is nothing for us to look up
            or delete for you.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            LifeXP does not ask anyone for personal information, including
            children.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Changes to this policy
          </h2>
          <p>
            If the app changes in a way that affects your privacy, we will update
            this policy and its effective date.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Contact
          </h2>
          <p>
            Questions about this policy can be sent to SMF Works at{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className={linkClass}>
              {CONTACT_EMAIL}
            </a>
            . For help with the app, see{" "}
            <a href="/lifexp/support" className={linkClass}>
              LifeXP Support
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
