import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import LogoIcon from "@/components/LogoIcon";
import {
  certifications,
  education,
  experience,
} from "@/lib/content/experience";
import { projects } from "@/lib/content/projects";
import { skillGroups } from "@/lib/content/skills";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Duke Fredrick Attah — DevOps Engineer and Cloud & DevOps Lead based in Lagos, Nigeria.",
  alternates: { canonical: "/resume" },
};

const summary =
  "DevOps Engineer and Cloud & DevOps Lead with 1.5+ years of experience building CI/CD pipelines, containerized workloads and cloud infrastructure on AWS. Technical Lead of the AWS Student Builder Group at Bells University of Technology and NVIDIA-certified in building RAGs and LLMs. Delivered production web platforms for remote clients, including the live Celebrate Naija event platform.";

const resumeProjects = [
  {
    name: "Celebrate Naija — Event Platform",
    stack: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Three.js, Framer Motion, Supabase",
    detail:
      "Designed and built the live Independence celebration platform (celebrate-naija.com.ng) with vendor registration, media accreditation, donor wall, live stream, gallery, shop, blog and admin tooling.",
  },
  ...projects
    .filter((project) => project.slug !== "celebrate-naija")
    .map((project) => ({
      name: project.title,
      stack: project.stack.map((tech) => tech.name).join(", "),
      detail: project.summary,
    })),
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 border-b border-slate-200 pb-1 text-[0.7rem] font-bold tracking-[0.16em] text-teal-700 uppercase">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <div className="resume-page">
      <div className="container-x">
        <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="link-arrow !text-[var(--muted)] hover:!text-[var(--violet-deep)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-2.5">
            <PrintButton />
            <a
              href={siteConfig.resumePdf}
              download="Duke-Fredrick-Attah-Resume.pdf"
              className="btn btn-primary !py-2.5 !text-[0.8rem]"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>
        </div>

        <article className="resume-sheet">
          {/* header */}
          <header className="flex items-start justify-between gap-6 border-b-2 border-teal-700 pb-3">
            <div>
              <h1 className="text-[1.9rem] leading-none font-extrabold tracking-tight text-slate-900">
                DUKE FREDRICK ATTAH
              </h1>
              <p className="mt-1.5 text-[0.92rem] font-semibold text-teal-700">
                DevOps Engineer · Cloud &amp; DevOps Lead
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.76rem] leading-relaxed text-slate-600">
                <span>Lagos, Nigeria</span>
                <span className="text-slate-300">|</span>
                <a href={siteConfig.phoneHref}>{siteConfig.phoneIntl}</a>
                <span className="text-slate-300">|</span>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </div>
              <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.76rem] leading-relaxed text-slate-600">
                <a href={siteConfig.linkedin} className="text-teal-700 underline decoration-teal-700/30 underline-offset-2">
                  linkedin.com/in/duke-attah-56b34635a
                </a>
                <span className="text-slate-300">|</span>
                <a href={siteConfig.github} className="text-teal-700 underline decoration-teal-700/30 underline-offset-2">
                  github.com/VeilInsipred
                </a>
                <span className="text-slate-300">|</span>
                <a href={siteConfig.siteUrl} className="text-teal-700 underline decoration-teal-700/30 underline-offset-2">
                  {siteConfig.siteUrl.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </div>
            <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-1">
              <Image
                src="/duke.jpg"
                alt="Duke Fredrick Attah"
                width={80}
                height={80}
                priority
                className="h-[80px] w-[80px] rounded-lg object-cover"
              />
            </div>
          </header>

          {/* summary */}
          <section className="mt-4">
            <SectionTitle>Professional Summary</SectionTitle>
            <p className="text-[0.86rem] leading-relaxed text-slate-700">{summary}</p>
          </section>

          {/* experience */}
          <section className="mt-4">
            <SectionTitle>Experience</SectionTitle>
            <div className="grid gap-3">
              {experience.map((entry) => (
                <div key={entry.company} className="r-item">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[0.92rem] font-bold text-slate-900">
                      {entry.company}
                    </h3>
                    <span className="shrink-0 text-[0.74rem] font-medium text-slate-500">
                      {entry.start} – {entry.end}
                    </span>
                  </div>
                  <p className="text-[0.74rem] text-slate-500">
                    {entry.location}
                    {entry.mode ? ` · ${entry.mode}` : ""}
                  </p>
                  <div className="mt-1.5 grid gap-2 border-l-2 border-teal-600/30 pl-3">
                    {entry.roles.map((role) => (
                      <div key={`${role.title}-${role.start}`}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <p className="text-[0.85rem] font-semibold text-slate-800">
                            {role.title}
                            {role.type ? (
                              <span className="ml-1.5 text-[0.73rem] font-normal text-slate-500">
                                · {role.type}
                              </span>
                            ) : null}
                          </p>
                          <span className="text-[0.73rem] text-slate-500">
                            {role.start} – {role.end}
                          </span>
                        </div>
                        <ul className="mt-0.5 grid gap-0.5 text-[0.81rem] leading-relaxed text-slate-600">
                          {role.bullets.slice(0, 2).map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* projects */}
          <section className="mt-4">
            <SectionTitle>Projects</SectionTitle>
            <div className="grid gap-2">
              {resumeProjects.map((project) => (
                <div key={project.name} className="r-item">
                  <p className="text-[0.85rem] font-semibold text-slate-800">
                    {project.name}
                    <span className="ml-1.5 text-[0.72rem] font-medium text-teal-700">
                      — {project.stack}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[0.8rem] leading-relaxed text-slate-600">
                    {project.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* skills */}
          <section className="mt-4">
            <SectionTitle>Technical Skills</SectionTitle>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-[0.8rem] leading-relaxed">
              {skillGroups.map((group) => (
                <div key={group.title} className="flex gap-1.5">
                  <span className="shrink-0 font-semibold text-slate-800">
                    {group.title}:
                  </span>
                  <span className="text-slate-600">{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* education + certifications */}
          <section className="mt-4 grid grid-cols-2 gap-6">
            <div>
              <SectionTitle>Education</SectionTitle>
              <p className="text-[0.86rem] font-semibold text-slate-800">
                {education.school}
              </p>
              <p className="text-[0.79rem] text-slate-600">
                {education.degree}, {education.field}
              </p>
              <p className="text-[0.73rem] text-slate-500">
                {education.start} – {education.end}
              </p>
              <p className="mt-0.5 text-[0.73rem] leading-relaxed text-slate-500">
                Activities: {education.activities}
              </p>
            </div>
            <div>
              <SectionTitle>Certifications</SectionTitle>
              {certifications.map((cert) => (
                <div key={cert.name}>
                  <p className="flex items-center gap-1.5 text-[0.86rem] font-semibold text-slate-800">
                    <LogoIcon slug="nvidia" className="h-4 w-4" />
                    {cert.name}
                  </p>
                  <p className="text-[0.79rem] text-slate-600">
                    {cert.issuer} — Certificate of Competence
                  </p>
                  <p className="mt-0.5 text-[0.75rem] leading-relaxed text-slate-500">
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-4 flex items-center justify-between border-t border-slate-200 pt-2 text-[0.7rem] text-slate-400">
            <span>References and project repositories available on request.</span>
            <Link href="/" className="inline-flex items-center gap-1 text-teal-700">
              {siteConfig.siteUrl.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
