import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import LogoIcon from "@/components/LogoIcon";

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

const focusLinks = [
  { label: "CI/CD Automation", href: "/#services" },
  { label: "AWS & Terraform", href: "/#services" },
  { label: "Kubernetes", href: "/#services" },
  { label: "Observability", href: "/#services" },
  { label: "Linux & Scripting", href: "/#services" },
  { label: "AI & RAG Engineering", href: "/#services" },
];

export default function Footer() {
  return (
    <footer className="site-footer no-print relative mt-8 border-t border-white/[0.07]">
      <div className="container-x py-10">
        <div className="glass overflow-hidden rounded-[2rem]">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <div className="flex items-center gap-2.5">
              <span className="pulse-dot" />
              <span className="font-mono text-[0.7rem] tracking-[0.14em] text-[var(--muted-strong)] uppercase">
                All systems operational
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] text-[var(--muted)]">
              <span>uptime 99.9%</span>
              <span className="text-white/20">/</span>
              <span>Lagos, Nigeria · WAT</span>
              <span className="text-white/20">/</span>
              <span>Next.js + Three.js</span>
            </div>
          </div>

          <div className="grid gap-9 px-5 py-9 sm:px-7 md:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
            <div>
              <Link href="/#home" className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-mint via-sky to-violet text-[1.05rem] font-extrabold text-[#03131a]">
                  D
                </span>
                <span className="leading-tight">
                  <span className="block text-base font-bold text-white">
                    {siteConfig.name}
                  </span>
                  <span className="block font-mono text-[0.6rem] tracking-[0.16em] text-[var(--muted)] uppercase">
                    {siteConfig.roleLong}
                  </span>
                </span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                Building automated, observable and reliable cloud systems — from
                the first commit to production traffic.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="chip transition-colors hover:border-mint/40 hover:text-white"
                >
                  <LogoIcon slug="github" colored={false} className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="chip transition-colors hover:border-mint/40 hover:text-white"
                >
                  <LogoIcon slug="linkedin" colored={false} className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="chip transition-colors hover:border-mint/40 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
              </div>
            </div>

            <div>
              <h3 className="mono-label !text-white/70">Explore</h3>
              <ul className="mt-4 grid gap-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--muted)] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mono-label !text-white/70">Focus Areas</h3>
              <ul className="mt-4 grid gap-2.5">
                {focusLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--muted)] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mono-label !text-white/70">Get in Touch</h3>
              <ul className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-start gap-2 transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-start gap-2 transition-colors hover:text-white"
                  >
                    <LogoIcon slug="whatsapp" className="mt-0.5 h-4 w-4 shrink-0" />
                    {siteConfig.phoneIntl}
                  </a>
                </li>
                <li className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  {siteConfig.location}
                </li>
              </ul>
              <Link href="/#contact" className="link-arrow mt-5">
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.07] px-5 py-4 font-mono text-[0.66rem] text-[var(--muted)] sm:flex-row sm:items-center sm:px-7">
            <span>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </span>
            <span>Built with Next.js, React Three Fiber &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
