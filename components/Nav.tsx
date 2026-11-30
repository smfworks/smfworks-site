"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const INTERNAL = [
  { href: "/#fleets", label: "Fleets" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const PRIVACY = { href: "/privacy", label: "Privacy" };

const ECOSYSTEM = [
  { href: "https://www.smfclearinghouse.com", label: "SMF Clearinghouse" },
  { href: "https://smfwisdomforge.com", label: "SMF WisdomForge" },
  { href: "https://agentshootout.com", label: "Agent Shootout" },
  { href: "https://github.com/smfworks", label: "GitHub" },
];

function ArrowUpRightIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-data-cyan via-forge-ember to-data-cyan transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-forge-border/90 bg-forge-navy/88 backdrop-blur-xl shadow-[0_8px_32px_-16px_rgba(0,0,0,0.85)]"
            : "border-b border-forge-border/40 bg-forge-navy/65 backdrop-blur-md"
        }`}
      >
        <div className="hairline-signal h-px w-full opacity-70" aria-hidden="true" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 rounded-lg py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember"
          >
            <span className="overflow-hidden rounded-lg border border-forge-border-strong/80 bg-[#0d1323] px-1.5 py-0.5 shadow-[0_0_20px_-8px_rgba(34,211,238,0.45)] transition-colors group-hover:border-data-cyan/60">
              <Image
                src="/smf-logo.png"
                alt="SMF Works"
                width={160}
                height={119}
                className="h-8 w-auto"
                priority
              />
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="font-display text-[1.02rem] font-semibold leading-none tracking-[-0.02em] text-text-primary transition-colors group-hover:text-data-cyan">
                SMF Works
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-dim">
                AI R&amp;D Project Lab
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm lg:flex" aria-label="Primary">
            {INTERNAL.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-1.5 font-display text-[13.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember ${
                    active
                      ? "bg-forge-surface-elevated text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      : "text-text-muted hover:bg-forge-surface-elevated/70 hover:text-text-primary"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-data-cyan shadow-[0_0_8px_#22d3ee]"
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </span>
                </Link>
              );
            })}

            <Link
              href={PRIVACY.href}
              aria-current={isActivePath(pathname, PRIVACY.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-1.5 font-display text-[13.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember ${
                isActivePath(pathname, PRIVACY.href)
                  ? "bg-forge-surface-elevated text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-text-muted hover:bg-forge-surface-elevated/70 hover:text-text-primary"
              }`}
            >
              {PRIVACY.label}
            </Link>

            <span className="mx-2 h-4 w-px bg-forge-border-strong" aria-hidden="true" />

            {ECOSYSTEM.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-text-muted transition-colors duration-200 hover:bg-forge-surface-elevated/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-ember"
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-text-dim transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-data-cyan" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-forge-border bg-forge-surface-elevated/80 transition-colors hover:border-forge-border-strong lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span
              className={`block h-0.5 w-5 bg-text-primary transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-text-primary transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-text-primary transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {open && (
          <div className="border-t border-forge-border bg-forge-navy/96 px-6 py-5 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1.5">
              <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-dim">
                SMF Works Lab
              </p>
              {INTERNAL.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 font-display text-sm font-medium transition-colors ${
                      active
                        ? "border border-data-cyan/30 bg-forge-surface-elevated text-text-primary"
                        : "text-text-muted hover:bg-forge-surface-elevated/70 hover:text-text-primary"
                    }`}
                  >
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-data-cyan shadow-[0_0_8px_#22d3ee]"
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href={PRIVACY.href}
                onClick={() => setOpen(false)}
                aria-current={isActivePath(pathname, PRIVACY.href) ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 font-display text-sm font-medium transition-colors ${
                  isActivePath(pathname, PRIVACY.href)
                    ? "border border-data-cyan/30 bg-forge-surface-elevated text-text-primary"
                    : "text-text-muted hover:bg-forge-surface-elevated/70 hover:text-text-primary"
                }`}
              >
                {PRIVACY.label}
              </Link>

              <div className="my-2 h-px bg-forge-border" aria-hidden="true" />

              <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-dim">
                Ecosystem
              </p>
              {ECOSYSTEM.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-text-muted transition-colors hover:bg-forge-surface-elevated/70 hover:text-text-primary"
                >
                  <span>{link.label}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-text-dim" />
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
