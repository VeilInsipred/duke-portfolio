import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { siteConfig, absoluteUrl } from "@/lib/siteConfig";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — DevOps Engineer`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.bio,
  keywords: [
    "Duke Fredrick Attah",
    "DevOps Engineer",
    "Cloud Engineer",
    "AWS",
    "Kubernetes",
    "Terraform",
    "CI/CD",
    "Prometheus",
    "Grafana",
    "Lagos",
    "Nigeria",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} — Portfolio`,
    title: `${siteConfig.name} — DevOps Engineer`,
    description:
      "CI/CD automation, AWS infrastructure as code, Kubernetes, observability and reliable delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — DevOps Engineer`,
    description:
      "CI/CD automation, AWS infrastructure as code, Kubernetes, observability and reliable delivery.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ebeaf0",
  colorScheme: "light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "DevOps Engineer",
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phoneIntl,
  url: siteConfig.siteUrl,
  image: absoluteUrl("/duke.jpg"),
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bells University of Technology",
  },
  worksFor: { "@type": "Organization", name: "Inventors Community" },
  knowsAbout: [
    "AWS",
    "Docker",
    "Kubernetes",
    "Terraform",
    "CI/CD",
    "GitHub Actions",
    "Prometheus",
    "Grafana",
    "Linux",
    "Python",
    "Retrieval-Augmented Generation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div className="site-backdrop" aria-hidden="true" />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
