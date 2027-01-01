import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProjectVisual from "@/components/ProjectVisual";
import { featuredProjects } from "@/lib/content/projects";

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="home-section">
      <div className="container-x">
        <div className="glass panel-pad">
          <SectionHeader
            eyebrow="Featured Projects"
            title="Selected Work"
            action={{ label: "View All Projects", href: "/projects" }}
          />

          <div className="projects-grid">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.07} className="h-full">
                <Link
                  href={`/projects/${project.slug}`}
                  className="project-tile group h-full"
                >
                  <div className="project-tile-thumb">
                    <ProjectVisual project={project} className="!rounded-[0.95rem]" />
                  </div>
                  <div className="project-tile-meta">
                    <div className="min-w-0">
                      <h3 className="project-tile-title">{project.title}</h3>
                      <p className="project-tile-sub">{project.short}</p>
                    </div>
                    <span className="project-tile-arrow" aria-hidden="true">
                      <ArrowUpRight className="h-[1.05rem] w-[1.05rem]" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
