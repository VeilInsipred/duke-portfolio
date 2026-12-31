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
  accent: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Assess",
    description:
      "Map the current systems, pain points and reliability goals before touching anything.",
    icon: Compass,
    accent: "#5eead4",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Design the cloud topology, networking and deployment strategy with security baked in.",
    icon: PenTool,
    accent: "#60a5fa",
  },
  {
    number: "03",
    title: "Automate",
    description:
      "Codify infrastructure with Terraform and containerize workloads for consistency.",
    icon: GitBranch,
    accent: "#a78bfa",
  },
  {
    number: "04",
    title: "Ship",
    description:
      "Build CI/CD pipelines with test, security and quality gates — then deploy with confidence.",
    icon: Rocket,
    accent: "#f472b6",
  },
  {
    number: "05",
    title: "Observe & Iterate",
    description:
      "Instrument metrics, logs and alerts, then improve reliability and cost with real data.",
    icon: LineChart,
    accent: "#fbbf24",
  },
];

export default function Process() {
  return (
    <section id="process" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="My Process"
          title={
            <>
              How I take an idea from{" "}
              <span className="text-gradient">zero to reliable</span>
            </>
          }
          sub="A repeatable delivery loop that keeps infrastructure predictable, deployments boring and incidents short."
        />

        <div className="relative mt-10">
          <div
            className="pointer-events-none absolute top-[3.2rem] right-[8%] left-[8%] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.07} className="h-full">
                  <div className="glass card-hover relative h-full p-5">
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-2xl border"
                        style={{
                          background: `${step.accent}16`,
                          borderColor: `${step.accent}40`,
                        }}
                      >
                        <Icon className="h-5 w-5" style={{ color: step.accent }} />
                      </span>
                      <span
                        className="font-mono text-[1.45rem] font-semibold tracking-tight opacity-60"
                        style={{ color: step.accent }}
                      >
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[1rem] font-bold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--muted)]">
                      {step.description}
                    </p>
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
