import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "Glassline Privacy Policy | SMF Works";
const description =
  "Privacy policy for the Glassline iPhone and iPad app by SMF Works. No account, no tracking, no ads, and no data collected by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/glassline/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/glassline/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function GlasslinePrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          Glassline Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 18, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            Glassline is an open-source intelligence (OSINT) app for iPhone and
            iPad, published by SMF Works. It brings public data from government
            and open-data sources into watchlists, a triage feed, a Location
            Brief, and a 3D map. The short version:{" "}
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
            <li>
              The app does not ask for or use your device's location.
            </li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What stays on your device
          </h2>
          <p>
            Glassline keeps its data on your device: the public signals it has
            downloaded, your watchlists and settings, the pages you choose to
            capture, and the dossiers and briefs you build. This is saved in the
            app's own storage on your device and in a storage area shared
            only with the Glassline share extension and widget. It is not sent to
            SMF Works.
          </p>
          <p>
            Your device's normal backups, if you have them turned on, may
            include this saved data. That is controlled by you and Apple, not by
            SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Optional iCloud sync (Glassline Pro)
          </h2>
          <p>
            If you subscribe to Glassline Pro and have iCloud enabled, you can
            sync your watchlists, dossiers, and saved evidence across your own
            Apple devices using your personal private iCloud database
            (iCloud.com.smfworks.glassline). That private database is controlled
            by your Apple Account and Apple's iCloud service; SMF Works
            cannot read, access, or modify it. If you are not signed into iCloud
            or turn sync off in Settings, Glassline keeps all data locally on
            your device.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Optional API key
          </h2>
          <p>
            If you choose to use the optional FBI Crime Data Explorer source, you
            can enter your own free api.data.gov key in Settings, under Data
            Sources. The key is stored in the Apple Keychain on your device, is
            marked so that it never leaves that device through iCloud Keychain,
            and is sent only to the FBI Crime Data Explorer service at
            api.usa.gov when the app requests state-level statistics.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Requests to public data sources
          </h2>
          <p>
            To download public data, the app connects directly from your device
            to the sources it uses, such as the GDELT Project, the U.S.
            Geological Survey, the National Weather Service, SEC EDGAR, the
            Federal Register, the U.S. Department of the Treasury (OFAC), the
            U.S. Department of State and UK FCDO travel advice, and, for the
            Location Brief, UK Police and city open-data portals. Like any
            internet request, these connections show your IP address to the
            service being contacted. Each of those services handles requests
            under its own privacy policy. SMF Works does not run a server in
            between and does not receive these requests.
          </p>
          <p>
            Requests identify the app with a fixed app name and an SMF Works
            contact address, as some sources such as the SEC and the National
            Weather Service require. This identifies the app, not you.
          </p>
          <p>
            When you capture a public web page, or open a signal's source,
            your device connects to that website.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Places you search and Apple services
          </h2>
          <p>
            The Location Brief lets you type a place or pick a preset. The place
            you type is sent to Apple's map search to find its coordinates,
            and the app then asks the relevant public crime and open-data
            sources about that area. Glassline uses Apple Maps to draw the map.
            Apple's privacy policy applies to Apple's services.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Crime and safety data
          </h2>
          <p>
            Crime information in Glassline is limited to aggregate or
            block-level public statistics. The app does not ingest, store, or
            show suspect names, mugshots, or other personal details about
            individuals. The Crime Risk map layer is off by default.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            Glassline is free to download and offers an optional Glassline Pro
            subscription. Purchases are handled entirely by Apple through the
            App Store, using your Apple Account. SMF Works does not receive or
            store your payment details. The app asks Apple, on your device,
            which subscriptions you have so it can unlock them, and it can ask
            Apple to restore them. Apple's own privacy policy applies to
            these purchases.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            Deleting the app removes its saved data from your device. If you
            used optional iCloud sync with Glassline Pro, you can manage or
            delete Glassline's private iCloud data in your Apple device's
            iCloud storage settings. You can remove a saved FBI Crime Data
            Explorer key at any time with Remove key in Settings, under Data
            Sources. Because SMF Works does not hold your information, there is
            nothing for us to look up or delete for you.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            Glassline does not ask anyone for personal information, including
            children.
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
            . For help with the app, see{" "}
            <a href="/glassline/support" className={linkClass}>
              Glassline Support
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
