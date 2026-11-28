import Link from "next/link";

export function SurfaceCard({
  children,
  className = "",
  href,
  tone = "cyan",
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  tone?: "cyan" | "copper";
}) {
  const accentClass = tone === "copper" ? "card-copper" : "";
  const classes = `surface-card card-lift overflow-hidden p-6 md:p-7 ${accentClass} ${className}`.trim();
  const topLine = (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
        tone === "copper" ? "via-forge-ember/65" : "via-data-cyan/65"
      } to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      aria-hidden="true"
    />
  );

  if (!href) {
    return (
      <div className={`group ${classes}`}>
        {topLine}
        {children}
      </div>
    );
  }
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${classes} block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember`}
      >
        {topLine}
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className={`${classes} block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember`}
    >
      {topLine}
      {children}
    </Link>
  );
}

export function Eyebrow({
  children,
  tone = "cyan",
}: {
  children: React.ReactNode;
  tone?: "ember" | "cyan";
}) {
  const color = tone === "cyan" ? "text-data-cyan" : "text-forge-ember";
  const line = tone === "cyan" ? "bg-data-cyan" : "bg-forge-ember";
  return (
    <div className="mb-5 inline-flex items-center gap-2.5">
      <span className={`h-px w-5 ${line}`} aria-hidden="true" />
      <p className={`${color} font-mono text-xs font-semibold uppercase tracking-[0.22em]`}>
        {children}
      </p>
    </div>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  body,
  tone = "cyan",
  align = "center",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  tone?: "ember" | "cyan";
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-12 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="font-display text-balance mb-4 text-3xl font-bold tracking-[-0.025em] text-text-primary md:text-4xl">
        {title}
      </h2>
      {body ? (
        <p className="text-pretty text-base leading-relaxed text-text-muted md:text-lg">
          {body}
        </p>
      ) : null}
    </div>
  );
}

export function Hairline() {
  return <hr className="hairline-rule mx-auto max-w-6xl" />;
}
