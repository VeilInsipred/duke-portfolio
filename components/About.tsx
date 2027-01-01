import Link from "next/link";
import { ArrowUpRight, Briefcase, Layers, Rocket, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { aboutStats, type AboutStat } from "@/lib/content/experience";
import { siteConfig } from "@/lib/siteConfig";

const statMeta: Record<AboutStat["icon"], { icon: LucideIcon; tone: string }> = {
  experience: { icon: Briefcase, tone: "tone-peach" },
  projects: { icon: Rocket, tone: "tone-lilac" },
  tools: { icon: Layers, tone: "tone-blue" },
};

export default function About() {
  return (
    <section id="about" className="home-section">
      <div className="container-x">
        <Reveal>
          <div className="glass panel-pad">
            <div className="about-grid">
              <div>
                <span className="eyebrow">About Me</span>
                <h2 className="section-title mt-3">
                  Automating delivery, building with purpose.
                </h2>

                <div className="stat-grid">
                  {aboutStats.map((stat) => {
                    const meta = statMeta[stat.icon];
                    const Icon = meta.icon;
                    return (
                      <div key={stat.label} className="stat-card">
                        <span className={`pastel-tile pastel-tile-sm ${meta.tone}`}>
                          <Icon />
                        </span>
                        <div>
                          <div className="stat-value">{stat.value}</div>
                          <div className="stat-label">{stat.label}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="about-copy">
                <p className="text-[0.95rem] leading-[1.78] text-[var(--muted-strong)]">
                  {siteConfig.bio}
                </p>
                <p className="mt-4 text-[0.92rem] leading-[1.78] text-[var(--muted)]">
                  Today I lead cloud and DevOps at Inventors Community and serve
                  as Technical Lead for the AWS Student Builder Group at Bells
                  University of Technology — running hands-on cloud sessions,
                  mentoring builders and shipping reliable products.
                </p>

                <div className="about-actions">
                  <Link href="/resume" className="btn btn-ghost btn-sm">
                    More About Me
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
