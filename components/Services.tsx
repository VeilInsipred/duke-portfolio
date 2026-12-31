import {
  Activity,
  Boxes,
  BrainCircuit,
  CloudCog,
  SquareTerminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { services } from "@/lib/content/services";

const icons: Record<string, LucideIcon> = {
  pipeline: Workflow,
  cloud: CloudCog,
  containers: Boxes,
  observability: Activity,
  terminal: SquareTerminal,
  ai: BrainCircuit,
};

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="What I Do"
          title={
            <>
              Services that keep software{" "}
              <span className="text-gradient">shipping &amp; running</span>
            </>
          }
          sub="From the first Terraform plan to the dashboard you check on Monday morning — I cover the delivery lifecycle end to end."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <article className="glass card-hover group relative h-full overflow-hidden p-6">
                  <div
                    className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: service.accent }}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between">
                    <span
                      className="icon-tile"
                      style={{
                        background: `${service.accent}16`,
                        borderColor: `${service.accent}3d`,
                      }}
                    >
                      <Icon className="h-[1.35rem] w-[1.35rem]" style={{ color: service.accent }} />
                    </span>
                    <span className="font-mono text-[0.68rem] text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-5 text-[1.12rem] font-bold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="relative mt-2.5 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                    {service.description}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span key={tag} className="chip !text-[0.62rem]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
