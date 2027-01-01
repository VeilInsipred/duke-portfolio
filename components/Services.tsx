import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Boxes,
  CloudCog,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { services, type ServiceTone } from "@/lib/content/services";

const icons: Record<string, LucideIcon> = {
  pipeline: Workflow,
  cloud: CloudCog,
  containers: Boxes,
  observability: Activity,
};

const toneClass: Record<ServiceTone, string> = {
  peach: "tone-peach",
  lilac: "tone-lilac",
  blue: "tone-blue",
  teal: "tone-teal",
};

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container-x">
        <div className="services-wrap">
          <div className="chrome-ring" aria-hidden="true" />

          <SectionHeader eyebrow="What I Do" title="Services I Offer" />

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = icons[service.icon];
              return (
                <Reveal key={service.title} delay={index * 0.06} className="h-full">
                  <Link
                    href="/#contact"
                    className="service-card card-hover group h-full"
                  >
                    <span className={`pastel-tile ${toneClass[service.tone]}`}>
                      <Icon />
                    </span>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                    <span className="service-arrow" aria-hidden="true">
                      <ArrowUpRight className="h-[1.15rem] w-[1.15rem]" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
