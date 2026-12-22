import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "StoryBox Privacy Policy | SMF Works";
const description =
  "Privacy policy for the StoryBox iPhone app by SMF Works. Child profiles, stories, recordings and listening progress stay on your iPhone. No account, no tracking, no ads, and no data collected by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/storybox/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/storybox/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function StoryBoxPrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          StoryBox Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 21, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            StoryBox is a storybook and audiobook app for iPhone, published by
            SMF Works, with illustrated stories for bedtime, car rides, quiet
            time and learning together. This policy explains what the app does
            with information. The short version:{" "}
            <strong>
              SMF Works does not collect, receive, or sell your information or
              your child&apos;s information.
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
            <li>SMF Works runs no server for the app.</li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What stays on your iPhone
          </h2>
          <p>StoryBox keeps everything it uses on your iPhone, including:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Child profiles</strong>, such as each child&apos;s name,
              age and favorite friend, and the All Kids (Siblings) setting.
            </li>
            <li>
              <strong>Stories and custom stories</strong> you make in Story
              Studio, and the audiobooks and story packs you choose to import.
            </li>
            <li>
              <strong>Listening progress</strong>, such as Continue Listening
              positions for each child, and your settings.
            </li>
            <li>
              <strong>Voice Studio recordings</strong>, if a parent or
              grandparent records their own voice reading a story.
            </li>
          </ul>
          <p>
            These are saved in the app&apos;s own storage on your iPhone. They
            are not sent to SMF Works. Your device&apos;s normal backups, if you
            have them turned on, may include this saved data. That is controlled
            by you and Apple, not by SMF Works.
          </p>
          <p>
            Custom stories are made on the iPhone from built-in templates. When
            the optional Apple Intelligence polish is available, it runs on the
            device.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Permissions
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Microphone</strong>: only if a grown-up chooses to record
              their own voice in Voice Studio. Recordings stay on the iPhone.
            </li>
            <li>
              <strong>NFC</strong>: only for optional Tap-to-Play story cards,
              to write and read StoryBox cards.
            </li>
            <li>
              <strong>Photos</strong>: the app asks to add to your photo
              library only so it can save a share card or video reel when you
              choose Save.
            </li>
          </ul>
          <p>Every permission is optional.</p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Imported audiobooks and story packs
          </h2>
          <p>
            A parent can import audiobooks and story packs from Files, iCloud
            Drive, AirDrop or the Share Sheet. Imported files are copied into
            the app&apos;s storage on your iPhone and are not sent to SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            StoryBox is free to download. Optional Family Pro is an
            auto-renewing monthly or annual subscription, which may start with a
            free trial, or a one-time lifetime purchase. Purchases are handled
            entirely by Apple through the App Store, using StoreKit and your
            Apple Account. SMF Works does not receive or store your payment
            details. You can manage or cancel a subscription in your Apple
            Account settings. Apple&apos;s own privacy policy applies to these
            purchases, and the{" "}
            <a
              href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
              className={linkClass}
            >
              Apple standard license agreement
            </a>{" "}
            is the app&apos;s terms of use.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Sharing
          </h2>
          <p>
            A parent can choose to share a story card or a short video reel.
            Sharing, purchases and other parent actions sit behind a grown-up
            check. Nothing is shared unless you tap share and pick where it
            goes. A privacy option lets you replace your child&apos;s name with
            a general phrase on share cards and captions.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            StoryBox is made for families to enjoy with children. Children
            listen and read along; the app does not ask them to type, chat or
            create an account. StoryBox does not knowingly collect personal
            information from anyone, including children. A child&apos;s name,
            if a parent enters one, stays on the iPhone.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            You can use &quot;Erase everything on this iPhone&quot; in the
            Family tab, or delete the app, to remove StoryBox&apos;s saved data
            from your device. Because SMF Works does not hold your information,
            there is nothing for us to look up or delete for you.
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
