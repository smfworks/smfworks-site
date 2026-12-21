import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "SMF Wisdom Forge Privacy Policy | SMF Works";
const description =
  "Privacy policy for the SMF Wisdom Forge iPhone and iPad app by SMF Works. No account, no tracking, no ads, and no data collected by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/wisdomforge/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/wisdomforge/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function WisdomForgePrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          SMF Wisdom Forge Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 20, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            SMF Wisdom Forge is a study and family lesson app for iPhone and
            iPad, published by SMF Works. A grown-up can read free books from
            the SMF Works Library, keep study notes, and turn a question, a
            book, or a moment from family life into a lesson. This policy
            explains what the app does with information. The short version:{" "}
            <strong>
              SMF Works does not collect, receive, or sell your family&apos;s
              information.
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
            <li>The app does not ask for or use your location, contacts, or photos.</li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What stays on your device
          </h2>
          <p>
            SMF Wisdom Forge keeps what you create and use on your device:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Lessons.</strong> The age group, the text a grown-up typed
              to ask for a lesson, the lesson that was written, whether it was
              approved, and the dates it was made and approved.
            </li>
            <li>
              <strong>Study notes, favorite quotes and bookmarks</strong> from
              the book readers, with the book and place they belong to.
            </li>
            <li>
              <strong>Reading progress</strong>, such as the last page, chapter
              or section you read, and your reading preferences.
            </li>
            <li>
              <strong>Study activity</strong>, such as the days you studied and
              the book you last opened.
            </li>
            <li>
              <strong>Downloaded books</strong> from the SMF Works Library.
            </li>
            <li>
              <strong>Settings</strong>, such as the AI provider a grown-up
              chose, whether the welcome tour is finished, and, if a grown-up
              has confirmed they are an adult, the date and versions of that
              confirmation.
            </li>
          </ul>
          <p>
            This is saved in the app&apos;s own storage on your device. It is
            not sent to SMF Works. Your device&apos;s normal backups, if you
            have them turned on, may include some of this data. That is
            controlled by you and Apple, not by SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            iCloud sync
          </h2>
          <p>
            Bookmarks, favorite quotes and study notes are Pro features. When
            you are signed in to iCloud and iCloud is available, the app also
            keeps a copy of them in your own private iCloud key-value storage,
            so they can appear on your other Apple devices signed in to the
            same Apple Account. That storage belongs to your Apple Account and
            is handled by Apple&apos;s iCloud service. SMF Works cannot see,
            read, or access it. If you are not signed in to iCloud, these items
            stay only on your device. Lessons, reading progress and downloaded
            books are not synced through iCloud by the app.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            How lessons are written
          </h2>
          <p>
            <strong>Apple&apos;s on-device AI (default).</strong> When
            Apple Intelligence is available, lessons are written by Apple&apos;s
            language model on your device. What a grown-up types does not leave
            the device for this. SMF Wisdom Forge does not use Apple&apos;s
            Private Cloud Compute.
          </p>
          <p>
            <strong>Your own cloud AI provider (optional, grown-ups only).</strong>{" "}
            In the Parent / Adult AI provider settings, a grown-up can connect
            their own OpenAI-compatible cloud service over https, such as
            OpenAI, xAI, Google Gemini or Anthropic. If they do:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              The grown-up adds their own API key. The app does not provide a
              key. The key is saved in the iOS Keychain on that device and is
              used only to sign requests to the provider the grown-up chose.
            </li>
            <li>
              The app asks the grown-up to confirm that their request will be
              sent to that provider before it uses it.
            </li>
            <li>
              When a lesson is requested, the app sends that provider the
              request text, the age range, and the app&apos;s lesson-writing
              instructions, directly from the device over https. It does not
              pass through SMF Works, and the app does not connect to servers
              on a home or local network.
            </li>
            <li>
              The provider handles the request under its own terms and privacy
              policy. SMF Works does not control how a provider stores or uses
              what it receives.
            </li>
          </ul>
          <p>
            Please do not put children&apos;s full names or other identifying
            details in lesson requests.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            SMF Works Library
          </h2>
          <p>
            The Library lists and downloads free, public books from the
            smfworks/smf-works-books repository on GitHub. Like any download
            from a website, GitHub receives the request, which includes the
            device&apos;s IP address, under{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              className={linkClass}
            >
              GitHub&apos;s privacy statement
            </a>
            . The app sends no account, name, or tracking identifier with these
            requests. Downloaded books are stored on your device.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            Lessons and reading are free. Optional Pro is available as a
            one-time purchase or an auto-renewing monthly subscription.
            Purchases are handled entirely by Apple through the App Store,
            using StoreKit and your Apple Account. SMF Works does not receive
            or store your payment details. You can manage or cancel a
            subscription in your Apple Account settings. Apple&apos;s own
            privacy policy applies to these purchases.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            SMF Wisdom Forge is an Education app, not a Kids category app. It is
            built for grown-ups to use with their children.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>No chatbot for children.</strong> Children never chat with
              an AI, and no AI-written text reaches a child&apos;s screen unless
              a grown-up has read and approved that lesson.
            </li>
            <li>
              <strong>Grown-ups use the adult tools.</strong> Writing lessons,
              approving them, changing AI settings, buying Pro, and printing
              are in the Parent / Adult area. The first time someone enters
              that area, the app asks them to confirm they are 18 or older and
              that they have read the disclaimer.
            </li>
            <li>
              <strong>Children&apos;s screens are read-only.</strong> They show
              approved lessons and can read them aloud with the voices built
              into iOS. They have no text fields, purchases, or web links.
            </li>
            <li>
              The app does not ask a child for any personal information.
            </li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Sharing
          </h2>
          <p>
            A grown-up can choose to share a card or a printed lesson. Nothing
            is shared unless they tap share and pick where it goes.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            You can delete lessons and study notes in the app, remove a
            provider key in AI provider settings, remove downloaded books, or
            delete the app to remove its data from your device. Items synced to
            your private iCloud storage are managed through your Apple Account.
            Because SMF Works does not hold your information, there is nothing
            for us to look up or delete for you.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Changes to this policy
          </h2>
          <p>
            If the app changes in a way that affects your privacy, we will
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
            .
          </p>
        </div>
      </div>
    </article>
  );
}
