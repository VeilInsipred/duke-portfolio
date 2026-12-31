import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects } from "@/lib/content/projects";
import { siteConfig } from "@/lib/siteConfig";

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Featured Projects"
          title={
            <>
              Selected work &amp; <span className="text-gradient">case studies</span>
            </>
          }
          sub="Real systems, running code and decisions I can walk you through — from a live event platform to pipelines, infrastructure and observability labs."
          action={{ label: "View All Projects", href: "/projects" }}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-4 sm:flex-row sm:items-center">
            <p className="font-mono text-[0.72rem] text-[var(--muted)]">
              <span className="text-mint">$</span> more repositories, workflows and
              experiments live on GitHub
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/projects" className="link-arrow">
                All projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
              >
                github.com/{siteConfig.githubUser}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
