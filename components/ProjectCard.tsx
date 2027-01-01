import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import LogoIcon from "@/components/LogoIcon";
import ProjectVisual from "@/components/ProjectVisual";
import type { Project } from "@/lib/content/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card-full card-hover">
      <ProjectVisual project={project} className="!rounded-[1.05rem]" />

      <div className="card-body">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="chip"
            style={{
              color: project.accent,
              background: `${project.accent}12`,
              borderColor: `${project.accent}2e`,
            }}
          >
            {project.category}
          </span>
          <span className="chip">{project.status}</span>
        </div>

        <h3 className="mt-3.5 text-[1.08rem] leading-snug font-bold tracking-tight text-[#15151f]">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-[0.86rem] leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech.name} className="chip !text-[0.62rem]">
              {tech.slug ? (
                <LogoIcon slug={tech.slug} className="h-3 w-3" />
              ) : null}
              {tech.name}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(28,28,48,0.07)] pt-4">
          <Link href={`/projects/${project.slug}`} className="link-arrow">
            Case study
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-3">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-[var(--muted)] transition-colors hover:text-[var(--violet-deep)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-[var(--muted)] transition-colors hover:text-[var(--violet-deep)]"
              >
                <LogoIcon slug="github" colored={false} className="h-3.5 w-3.5" />
                Code
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
