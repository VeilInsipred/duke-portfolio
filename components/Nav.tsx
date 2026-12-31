"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const desktopLinks = siteConfig.nav.filter(
  (item) => item.label !== "Home" && item.label !== "Contact",
);

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav-shell no-print">
      <nav className="nav-pill" data-scrolled={scrolled} aria-label="Main navigation">
        <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-3 sm:pl-4">
          <Link
            href="/#home"
            className="group flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-mint via-sky to-violet text-[1.05rem] font-extrabold text-[#03131a] shadow-[0_8px_24px_-8px_rgba(94,234,212,0.7)]">
              D
            </span>
            <span className="leading-tight">
              <span className="block text-[0.92rem] font-bold tracking-tight text-white">
                Duke
              </span>
              <span className="block font-mono text-[0.58rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                DevOps Engineer
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {desktopLinks.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              className="btn btn-primary hidden !px-4 !py-2.5 !text-[0.8rem] sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="mx-2 mb-2 rounded-3xl border border-white/10 bg-[#070c13]/95 p-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--muted-strong)] transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-3 w-full"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
