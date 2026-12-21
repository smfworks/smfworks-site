import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/lib/lab";

const title = "ShelfChef Privacy Policy | SMF Works";
const description =
  "Privacy policy for the ShelfChef: Scan & Cook iPhone app by SMF Works. Scanning and recipes run on your iPhone. No account, no tracking, no ads, and no data collected by SMF Works.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://smfworks.com/shelfchef/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://smfworks.com/shelfchef/privacy",
    siteName: "SMF Works",
    type: "website",
  },
};

const linkClass =
  "text-text-primary underline decoration-forge-border-strong underline-offset-4 hover:text-data-cyan";

export default function ShelfChefPrivacyPage() {
  return (
    <article className="bg-forge-navy px-6 pt-32 pb-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary">
          ShelfChef Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-text-dim">
          Effective date: December 21, 2026
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-muted">
          <p>
            ShelfChef: Scan &amp; Cook is an iPhone app, published by SMF Works,
            that turns a photo of your fridge or pantry into dinner ideas. This
            policy explains what the app does with information. The short
            version:{" "}
            <strong>
              scanning and recipes run on your iPhone, and SMF Works does not
              collect, receive, or sell your information.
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
            <li>SMF Works runs no server for the app. The app does not ask for your location or contacts.</li>
          </ul>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            What happens on your iPhone
          </h2>
          <p>
            When you take or pick a photo, ShelfChef finds ingredients with
            Apple&apos;s on-device frameworks: Vision image recognition, text
            recognition (OCR) for labels, and barcode reading. Recipes are
            matched on the device, and when Apple Intelligence is available,
            recipe names and descriptions are written by Apple&apos;s on-device
            language model. None of this sends your photos or ingredients off
            your iPhone, and ShelfChef does not use Apple&apos;s Private Cloud
            Compute.
          </p>
          <p>The app keeps these on your device:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Your kitchen profile</strong>: the allergens you want to
              avoid, your diet style, your kitchen equipment, and any ingredients
              you never want.
            </li>
            <li>
              <strong>Scan history</strong>: the date, the ingredients found,
              and the fridge photo you scanned.
            </li>
            <li>
              <strong>Your cookbook</strong> of saved recipes, and{" "}
              <strong>meals you cooked</strong>, with optional before and after
              photos and the food you used up.
            </li>
            <li>
              <strong>Settings</strong>, such as whether onboarding is finished,
              whether Deep Scan is on, the provider you chose, and whether you
              agreed to send photos to it.
            </li>
          </ul>
          <p>
            This is saved in the app&apos;s own storage on your device. It is
            not sent to SMF Works, and the app does not sync it through iCloud.
            Your device&apos;s normal backups, if you have them turned on, may
            include it. That is controlled by you and Apple, not by SMF Works.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Camera and photos
          </h2>
          <p>
            The app asks for the camera so you can photograph your fridge and
            plated meals, and uses the photo picker so you can choose an existing
            photo. It asks to add to your photo library only so it can save a
            share card or video reel when you tap Save.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deep Scan (optional, off by default)
          </h2>
          <p>
            Deep Scan is an optional Pro feature for harder-to-read fridges. It
            is off until you turn it on and add your own API key for an AI
            provider you choose: OpenAI, xAI, Anthropic, Google Gemini, or one
            custom public https address. If you use it:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              You add your own API key. The app does not provide a key. The key
              is saved in the iOS Keychain on this device only and is used only
              to sign requests to the provider you chose.
            </li>
            <li>
              Before the first Deep Scan to a provider, the app shows a one-time
              consent screen that names the provider&apos;s address and says
              what will be sent. While Deep Scan is on, the scan screen shows
              where photos go.
            </li>
            <li>
              When you scan, the app sends a downscaled copy of your fridge
              photo and its ingredient-reading instructions directly from your
              iPhone to that provider over https. It does not pass through SMF
              Works, and SMF Works never receives the photo, your key, or the
              result.
            </li>
            <li>
              The built-in providers are locked to their official addresses, and
              a custom address must be a public https address.
            </li>
            <li>
              The provider handles the request under its own terms and privacy
              policy. SMF Works does not control how a provider stores or uses
              what it receives.
            </li>
          </ul>
          <p>
            You can turn Deep Scan off or remove your key in Settings at any
            time.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Purchases
          </h2>
          <p>
            Scanning and recipes are free. Optional ShelfChef Pro is an
            auto-renewing monthly or annual subscription, which may start with
            a free trial. Purchases are handled entirely by Apple through the
            App Store, using StoreKit and your Apple Account. SMF Works does not
            receive or store your payment details. You can manage or cancel a
            subscription in your Apple Account settings. Apple&apos;s own
            privacy policy applies to these purchases, and the{" "}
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
            You can choose to share a recipe card or a short video reel. Nothing
            is shared unless you tap share and pick where it goes.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Allergens
          </h2>
          <p>
            Allergen filters are a helper, not a guarantee. Always check labels
            yourself. Your allergen choices stay on your device.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Children
          </h2>
          <p>
            ShelfChef is a cooking app for adults and is not directed to
            children. The app does not knowingly collect information from
            anyone, including children.
          </p>

          <h2 className="pt-3 font-display text-2xl font-bold text-text-primary">
            Deleting your data
          </h2>
          <p>
            You can remove saved recipes from your cookbook, remove a provider
            key in Settings, or delete the app to remove all of its data from
            your device. Because SMF Works does not hold your information, there is
            nothing for us to look up or delete for you.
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
