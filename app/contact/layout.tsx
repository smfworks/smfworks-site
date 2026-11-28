import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write the SMF Works AI R&D lab. Direct email michael@smfworks.com and X @MichaelGannotti.",
  alternates: { canonical: "https://smfworks.com/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
