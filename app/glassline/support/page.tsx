import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "Glassline Support | SMF Works";
const description =
  "Help and frequently asked questions for the Glassline iPhone and iPad app by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/glassline/support" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/glassline/support",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

const faqs: { q: string; a: string }[] = [
  {
    q: "What is Glassline?",
    a: "Glassline brings public data from government and open-data sources into one app: a triage feed of new signals, watchlists, dossiers for the signals you keep, a Location Brief, and a 3D globe with a time scrubber, flow arcs, and a hotspot tour. No account is needed.",
  },
  {
    q: "Where does the data come from?",
    a: "From public sources, including the GDELT Project, the U.S. Geological Survey, the National Weather Service, SEC EDGAR, the Federal Register, U.S. Department of State and UK FCDO travel advice, UK Police, city open-data portals, and the optional FBI Crime Data Explorer. Each signal links back to its source. Data can be delayed, incomplete, or revised, and is not for navigation or safety-critical decisions. The full list of sources and attributions is in the app under Settings, Data Sources.",
  },
  {
    q: "How do I refresh?",
    a: "Pull down on the Triage feed, or tap the refresh button at the top right. Glassline also refreshes in the background when iOS allows it.",
  },
  {
    q: "How do I use the map?",
    a: "Tap the map icon at the top left of Triage to open the Telemetry Globe. Use the category chips to show or hide types of signals, the time scrubber at the bottom to look at the last 6, 24, or 72 hours, and the Tour button to fly through the current hotspots. Tap a marker to see its details, fly to it, or open its source.",
  },
  {
    q: "What is the Location Brief?",
    a: "Tap the location icon at the top left of Triage, then type a place or pick a preset. The brief gathers nearby public signals, weather alerts, travel advisories for that country, and aggregate crime counts where a public dataset covers the area. It shows counts only, not a risk score.",
  },
  {
    q: "Why is the Crime Risk layer off?",
    a: "Crime data is off by default to keep the map calm and to avoid presenting crime statistics as a judgment about a place. You can turn the layer on from the map's layer controls.",
  },
  {
    q: "How do I add an FBI Crime Data Explorer key?",
    a: "The FBI Crime Data Explorer source is optional. Get a free key at api.data.gov/signup, then open Settings, Data Sources, paste the key, and save. The key is stored in the Apple Keychain on your device. Use Remove key in the same place to delete it.",
  },
  {
    q: "How do I capture a web page?",
    a: "Tap the plus button in Triage and enter a public http or https address, or share a link to Glassline from another app. Glassline saves a snapshot with a SHA-256 hash.",
  },
  {
    q: "What does Glassline Pro include?",
    a: "Glassline is free to download, and the core triage feed, public feeds, snapshots, and local dossiers work without a subscription. Glassline Pro is an optional subscription at $5.99 a month or $52.99 a year.",
  },
  {
    q: "How do I manage or restore a subscription?",
    a: "Open the sparkles button on the Lines tab, or open Settings and tap Manage Glassline Pro, to see the plans and Restore Purchases. You can manage or cancel a subscription in the Settings app on your device, under your name, Subscriptions.",
  },
  {
    q: "How do I get a refund?",
    a: "Apple handles all purchases and refunds. You can request a refund at reportaproblem.apple.com.",
  },
];

export default function GlasslineSupportPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          Glassline Support
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          Glassline is an open-source intelligence app for iPhone and iPad from
          SMF Works. Answers to common questions are below.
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
              . Please include your device model and iOS version.
            </p>
            <p className="mt-2">
              See also the{" "}
              <a href="/glassline/privacy" className={linkClass}>
                Glassline Privacy Policy
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
