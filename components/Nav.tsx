"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const sectionIds = siteConfig.nav.map((item) => item.href.replace("/#", ""));

const secondaryLinks = [
  { label: "All Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (pathname !== "/") return;

      const marker = window.scrollY + 190;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) current = sectionIds[sectionIds.length - 1];
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === "/" && href === `/#${active}`;

  return (
    <header className="nav-shell no-print">
      <nav className="nav-pill" data-scrolled={scrolled} aria-label="Main navigation">
        <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-3 sm:pl-4">
          <Link
            href="/#home"
            className="group flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <span className="logo-mark">D</span>
            <span className="leading-tight">
              <span className="block text-[0.95rem] font-extrabold tracking-tight text-[var(--text)]">
                {siteConfig.shortName}
              </span>
              <span className="mt-0.5 block text-[0.62rem] font-medium tracking-[0.02em] text-[var(--muted)]">
                {siteConfig.role}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                data-active={isActive(item.href)}
                aria-current={isActive(item.href) ? "location" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              className="btn btn-ghost btn-sm hidden sm:inline-flex"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/90 bg-white/70 text-[var(--text)] shadow-[var(--shadow-soft)] transition-colors hover:bg-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="mobile-menu" className="mobile-menu mx-2 mb-2 p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mobile-link"
                  data-active={isActive(item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-white/80 pt-2.5">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="chip transition-colors hover:bg-white hover:text-[var(--text)]"
                >
                  {link.label}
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
