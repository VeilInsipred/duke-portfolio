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
    <div className="pt-[calc(var(--nav-height)+3.2rem)] pb-16 sm:pb-24">
      <div className="container-x">
        <Reveal>
          <Link href="/" className="link-arrow !text-[var(--muted)] hover:!text-mint">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <span className="eyebrow mt-8 block w-fit">All Projects</span>
          <h1 className="section-title mt-4 max-w-3xl">
            Systems I&apos;ve built,{" "}
            <span className="text-gradient">shipped &amp; operated</span>
          </h1>
          <p className="section-sub mt-5">
            Every project below is a real repository or a live product — not a
            mockup. Each case study covers the problem, the architecture
            decisions and what I would do next.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 0.07} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass mt-12 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white">
                Want to see the code — or build something similar?
              </h2>
              <p className="mt-1.5 text-sm text-[var(--muted)]">
                Every repository is open on GitHub. I&apos;m always happy to walk
                through the architecture or help your team ship more reliably.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost !py-3"
              >
                Browse GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link href="/#contact" className="btn btn-primary !py-3">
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
