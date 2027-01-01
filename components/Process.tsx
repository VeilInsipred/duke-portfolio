import {
  Compass,
  GitBranch,
  LineChart,
  PenTool,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Assess",
    description:
      "Map the current systems, pain points and reliability goals before touching anything.",
    icon: Compass,
    tone: "tone-peach",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Design the cloud topology, networking and deployment strategy with security baked in.",
    icon: PenTool,
    tone: "tone-lilac",
  },
  {
    number: "03",
    title: "Automate",
    description:
      "Codify infrastructure with Terraform and containerize workloads for consistency.",
    icon: GitBranch,
    tone: "tone-blue",
  },
  {
    number: "04",
    title: "Ship",
    description:
      "Build CI/CD pipelines with test, security and quality gates — then deploy with confidence.",
    icon: Rocket,
    tone: "tone-rose",
  },
  {
    number: "05",
    title: "Observe & Iterate",
    description:
      "Instrument metrics, logs and alerts, then improve reliability and cost with real data.",
    icon: LineChart,
    tone: "tone-teal",
  },
];

export default function Process() {
  return (
    <section id="process" className="home-section">
      <div className="container-x">
        <div className="glass panel-pad">
          <SectionHeader eyebrow="My Process" title="How I Ship Reliable Systems" />

          <div className="process-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.06} className="h-full">
                  <div className="process-card h-full">
                    <div className="flex items-center gap-2.5">
                      <span className={`pastel-tile pastel-tile-sm ${step.tone}`}>
                        <Icon />
                      </span>
                      <span className="process-num">{step.number}</span>
                    </div>
                    <h3 className="process-title">{step.title}</h3>
                    <p className="process-desc">{step.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
