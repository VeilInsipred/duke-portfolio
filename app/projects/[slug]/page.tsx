import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import LogoIcon from "@/components/LogoIcon";
import ProjectVisual from "@/components/ProjectVisual";
import { getProject, projects } from "@/lib/content/projects";
import { siteConfig } from "@/lib/siteConfig";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · ${siteConfig.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="pt-[calc(var(--nav-height)+2.8rem)] pb-16 sm:pb-24">
      <div className="container-x">
        <Reveal>
          <Link href="/projects" className="link-arrow !text-[var(--muted)] hover:!text-mint">
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="chip"
                  style={{
                    color: project.accent,
                    background: `${project.accent}14`,
                    borderColor: `${project.accent}33`,
                  }}
                >
                  {project.category}
                </span>
                <span className="chip">{project.status}</span>
                <span className="chip">{project.year}</span>
              </div>
              <h1 className="section-title mt-5 !text-[clamp(2.1rem,5vw,3.6rem)]">
                {project.title}
              </h1>
              <p className="section-sub mt-5 !text-[1.02rem]">{project.summary}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Visit live site
                  </a>
                ) : null}
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <LogoIcon slug="github" colored={false} className="h-4 w-4" />
                    View source
                  </a>
                ) : null}
                <Link href="/#contact" className="link-arrow">
                  Discuss a similar project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="glass-soft grid grid-cols-2 gap-px overflow-hidden !rounded-2xl bg-white/[0.06]">
              {project.highlights.map((item) => (
                <div key={item.label} className="bg-[#080e16]/90 px-4 py-4">
                  <div className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                    {item.label}
                  </div>
                  <div
                    className="mt-1.5 text-[1.05rem] leading-tight font-bold tracking-tight"
                    style={{ color: project.accent }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass mt-10 p-3 sm:p-4">
            <ProjectVisual project={project} className="!rounded-[1.4rem]" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.55fr_0.85fr] lg:gap-12">
          {/* main content */}
          <div className="grid gap-10">
            <Reveal>
              <div>
                <span className="eyebrow">Overview</span>
                <div className="mt-5 grid gap-4">
                  {project.overview.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[0.98rem] leading-[1.85] text-[var(--muted-strong)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="glass-soft relative overflow-hidden p-5 sm:p-6">
                <div
                  className="absolute top-0 bottom-0 left-0 w-1"
                  style={{ background: project.accent }}
                  aria-hidden="true"
                />
                <span className="eyebrow">The Problem</span>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-[var(--muted-strong)]">
                  {project.problem}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <span className="eyebrow">What I Built</span>
                <ul className="mt-5 grid gap-3">
                  {project.approach.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-[var(--muted-strong)]"
                    >
                      <CheckCircle2
                        className="mt-1 h-[1.05rem] w-[1.05rem] shrink-0"
                        style={{ color: project.accent }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {project.note ? (
              <Reveal>
                <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-[0.85rem] leading-relaxed text-[var(--muted)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                  {project.note}
                </div>
              </Reveal>
            ) : null}
          </div>

          {/* sidebar */}
          <aside className="grid content-start gap-4">
            <Reveal delay={0.05}>
              <div className="glass p-5 sm:p-6">
                <span className="mono-label !text-white/70">Tech Stack</span>
                <ul className="mt-4 grid gap-2.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center gap-3 text-[0.88rem] text-[var(--muted-strong)]"
                    >
                      {tech.slug ? (
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                          <LogoIcon slug={tech.slug} className="h-4 w-4" />
                        </span>
                      ) : (
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-[0.6rem] text-mint">
                          {tech.name.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                      {tech.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass p-5 sm:p-6">
                <span className="mono-label !text-white/70">Project Details</span>
                <dl className="mt-4 grid gap-4">
                  <div>
                    <dt className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                      Role
                    </dt>
                    <dd className="mt-1 text-[0.88rem] text-[var(--muted-strong)]">
                      {project.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                      Timeline
                    </dt>
                    <dd className="mt-1 text-[0.88rem] text-[var(--muted-strong)]">
                      {project.timeline}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                      Links
                    </dt>
                    <dd className="mt-2 flex flex-col gap-2">
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="link-arrow text-[0.8rem]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {project.live.replace(/^https?:\/\//, "")}
                        </a>
                      ) : null}
                      {project.repo ? (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="link-arrow text-[0.8rem]"
                        >
                          <LogoIcon slug="github" colored={false} className="h-3.5 w-3.5" />
                          {project.repoName}/README
                        </a>
                      ) : null}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div
                className="relative overflow-hidden rounded-[1.6rem] border p-5 sm:p-6"
                style={{
                  borderColor: `${project.accent}33`,
                  background: `linear-gradient(150deg, ${project.accent}1c, rgba(255,255,255,0.02))`,
                }}
              >
                <h3 className="text-[1rem] font-bold text-white">
                  Need something like this?
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-[var(--muted)]">
                  I can help you design, automate or rescue the pipeline and
                  infrastructure behind it.
                </p>
                <Link href="/#contact" className="btn btn-primary mt-4 !px-4 !py-2.5 !text-[0.8rem]">
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>

        {/* next project */}
        <Reveal>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="glass card-hover group mt-14 flex flex-col justify-between gap-3 p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <div>
              <span className="mono-label">Next project</span>
              <p className="mt-1.5 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-mint">
                {nextProject.title}
              </p>
            </div>
            <span className="link-arrow">
              View case study
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
