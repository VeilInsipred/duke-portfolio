import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/content/projects";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "DevOps and software projects by Duke Fredrick Attah — CI/CD pipelines, Terraform on AWS, Kubernetes observability, Linux automation and the live Celebrate Naija platform.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="subpage">
      <div className="container-x">
        <Reveal>
          <div className="glass panel-pad">
            <Link
              href="/"
              className="link-arrow !text-[var(--muted)] hover:!text-[var(--violet-deep)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
            <span className="eyebrow mt-6 flex w-fit">All Projects</span>
            <h1 className="section-title mt-3 max-w-3xl">
              Systems I&apos;ve built,{" "}
              <span className="text-gradient">shipped &amp; operated</span>
            </h1>
            <p className="section-sub mt-4">
              Every project below is a real repository or a live product — not a
              mockup. Each case study covers the problem, the architecture
              decisions and what I would do next.
            </p>
          </div>
        </Reveal>

        <div className="home-section grid gap-[0.95rem] md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 0.06} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass panel-pad home-section flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#15151f]">
                Want to see the code — or build something similar?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                Every repository is open on GitHub. I&apos;m always happy to walk
                through the architecture or help your team ship more reliably.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Browse GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link href="/#contact" className="btn btn-primary">
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
