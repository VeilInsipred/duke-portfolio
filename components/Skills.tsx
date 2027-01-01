import Reveal from "@/components/Reveal";
import LogoIcon from "@/components/LogoIcon";
import { primaryTools, secondaryTools } from "@/lib/content/skills";

export default function Skills() {
  return (
    <section id="skills" className="home-section">
      <div className="container-x">
        <Reveal>
          <div className="glass panel-pad">
            <span className="eyebrow">Tools &amp; Skills</span>
            <h2 className="section-title mt-3">Technologies I Use</h2>

            <div className="tech-grid">
              {primaryTools.map((tool) => (
                <div key={tool.slug} className="tech-tile">
                  <LogoIcon slug={tool.slug} className="h-[1.72rem] w-[1.72rem]" />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>

            <div className="tech-more">
              <span className="tech-more-label">Also in the toolkit</span>
              {secondaryTools.map((tool) => (
                <span key={tool.slug} className="tech-more-chip">
                  {tool.name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
