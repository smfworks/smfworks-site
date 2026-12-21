import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "RoamWrapped Privacy Policy | SMF Works";
const description =
  "Privacy policy for the RoamWrapped iPhone app by SMF Works. Photo dates and places, Apple Health totals and visits are processed on your iPhone. No account, no tracking, no ads, and no data collected by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/roamwrapped/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/roamwrapped/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function RoamWrappedPrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          RoamWrapped Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 21, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            RoamWrapped is an iPhone app, published by SMF Works, that turns
            your trips, commutes and everyday movement into a year-in-review of
            stats, maps and share cards. This policy explains what the app does
            with information. The short version:{" "}
            <strong>
              your photos, health data and locations are processed on your
              iPhone, and SMF Works does not collect, receive, or sell your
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
            <li>SMF Works runs no server for the app.</li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What happens on your iPhone
          </h2>
          <p>
            With your permission, RoamWrapped reads the date and location saved
            with your photos to work out the cities, countries and trips in your
            year. It does not look at what is in your photos for this. If you
            allow Apple Health access, it reads steps, walking and running
            distance, and flights climbed to count miles walked. If you turn on
            Passive Places, it uses low-power visit detection to stamp the
            coffee shops, parks and other places you spend time. All of this is
            worked out on your iPhone.
          </p>
          <p>
            When Apple Intelligence is available, short persona lines and
            roasts are written by Apple&apos;s on-device language model from a
            summary of your stats, and every line is checked before it is
            shown. Otherwise the app uses built-in lines. None of this sends
            your information off your iPhone.
          </p>
          <p>The app keeps these on your device:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Your year summary</strong>: cities, trips, places and
              movement totals worked out from your photos, Health and visits.
            </li>
            <li>
              <strong>Places you visited</strong> that Passive Places stamped,
              if you turned it on.
            </li>
            <li>
              <strong>Settings</strong>, such as your theme, watermark choice,
              reminders, and whether onboarding is finished.
            </li>
          </ul>
          <p>
            This is saved in the app&apos;s own storage on your device. It is
            not sent to SMF Works, and the app does not sync it through iCloud.
            Your device&apos;s normal backups, if you have them turned on, may
            include it. That is controlled by you and Apple, not by SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Permissions
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Photos</strong>: to read the date and location of your
              photos. The app asks to add to your photo library only so it can
              save a share card or video reel when you tap Save. You can also
              pick a screenshot of a friend&apos;s Vibe Check code.
            </li>
            <li>
              <strong>Apple Health</strong>: to read steps, distance and
              flights climbed. RoamWrapped never writes to Health.
            </li>
            <li>
              <strong>Location</strong>: for low-power visit detection when you
              turn on Passive Places. Locations stay on your iPhone.
            </li>
            <li>
              <strong>Notifications</strong>: only for the optional Monthly
              MiniWrapped and Trip-End Wrapped reminders, which are scheduled
              on your iPhone.
            </li>
          </ul>
          <p>
            Every permission is optional. Without them you can still explore
            the Demo Year.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Apple Maps
          </h2>
          <p>
            The globe view uses Apple Maps to draw map imagery. Like any map,
            this loads map images from Apple, and Apple&apos;s privacy policy
            applies to that. RoamWrapped does not send your trips or places to
            SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            RoamWrapped is free to download. Optional RoamWrapped Pro is an
            auto-renewing monthly or annual subscription, which may start with
            a free trial, or a one-time lifetime purchase. Purchases are
            handled entirely by Apple through the App Store, using StoreKit and
            your Apple Account. SMF Works does not receive or store your
            payment details. You can manage or cancel a subscription in your
            Apple Account settings. Apple&apos;s own privacy policy applies to
            these purchases, and the{" "}
            <a
              href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
              className={linkClass}
            >
              Apple standard license agreement
            </a>{" "}
            is the app&apos;s terms of use.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Sharing and Vibe Check
          </h2>
          <p>
            You can choose to share a card or a short video reel. Nothing is
            shared unless you tap share and pick where it goes. Vibe Check lets
            you compare stats with a friend using a code or QR code that you
            send or scan yourself. The code holds a display name and summary
            totals, such as cities, countries, miles and coffee shops, plus up to
            three city names. It holds no coordinates. It is not uploaded to SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            RoamWrapped is not directed to children. The app does not knowingly
            collect information from anyone, including children.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            You can rescan your photos in Settings, turn off any permission in
            the iPhone Settings app, or delete the app to remove all of its
            data from your device. Because SMF Works does not hold your
            information, there is nothing for us to look up or delete for you.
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
