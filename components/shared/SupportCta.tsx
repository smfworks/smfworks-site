import Button from "@/components/shared/Button";
import { SUPPORT_THE_LAB_URL } from "@/content/lib/lab";

export default function SupportCta() {
  return (
    <section
      className="relative bg-forge-navy px-6 py-20"
      aria-labelledby="support-the-lab-heading"
    >
      <div className="surface-card relative mx-auto max-w-2xl overflow-hidden p-8 text-center md:p-11">
        <div
          className="hairline-signal pointer-events-none absolute inset-x-0 top-0 h-px opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-forge-ember/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forge-ember">
            Independent R&amp;D · Voluntary
          </p>
          <h2
            id="support-the-lab-heading"
            className="font-display mb-3 text-2xl font-bold tracking-[-0.02em] text-text-primary md:text-3xl"
          >
            Support the lab
          </h2>
          <p className="mx-auto mb-7 max-w-lg text-sm leading-relaxed text-text-muted md:text-base">
            SMF Works publishes its research, benchmarks, templates, and books in
            the open. Voluntary pay-what-you-want support helps fund compute and
            open R&amp;D—not a product purchase.
          </p>
          <Button href={SUPPORT_THE_LAB_URL} variant="primary">
            <span>Support the lab</span>
            <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
