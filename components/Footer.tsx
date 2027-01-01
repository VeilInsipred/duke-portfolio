import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import LogoIcon from "@/components/LogoIcon";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#projects" },
  { label: "Process", href: "/#process" },
  { label: "Credentials", href: "/#credentials" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

export default function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container-x">
        <div className="footer-bar">
          <div className="flex items-center gap-2.5">
            <span className="logo-mark logo-mark-sm">D</span>
            <span className="text-[0.76rem] font-medium text-[var(--muted)]">
              © {new Date().getFullYear()} {siteConfig.name}
            </span>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="footer-icon-link"
            >
              <LogoIcon slug="github" colored={false} className="h-[0.95rem] w-[0.95rem]" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="footer-icon-link"
            >
              <LogoIcon slug="linkedin" colored={false} className="h-[0.95rem] w-[0.95rem]" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="footer-icon-link"
            >
              <Mail className="h-[0.95rem] w-[0.95rem]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
