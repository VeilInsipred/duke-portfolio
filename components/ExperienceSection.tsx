import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Award,
  GraduationCap,
  Quote,
  Users,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import LogoIcon from "@/components/LogoIcon";
import { certifications, education } from "@/lib/content/experience";

type CredentialCard = {
  badge: string;
  text: string;
  name: string;
  role: string;
  avatar: ReactNode;
  initials?: boolean;
};

const nvidia = certifications[0];

const credentials: CredentialCard[] = [
  {
    badge: "Certification · NVIDIA",
    text:
      nvidia?.detail ??
      "Certificate of competence in retrieval-augmented generation pipelines and large language model application development.",
    name: "Building RAGs & LLMs",
    role: "NVIDIA · Certificate of Competence",
    avatar: <LogoIcon slug="nvidia" className="h-[1.15rem] w-[1.15rem]" />,
  },
  {
    badge: "Leadership · AWS SBG",
    text:
      "Leading the technical direction of the AWS Student Builder Group at Bells University of Technology — planning hands-on cloud sessions, mentoring builders and organising technical events.",
    name: "Technical Lead",
    role: "AWS Student Builder Group · Bells University · Jul 2026 – Present",
    avatar: <LogoIcon slug="aws" className="h-[1.25rem] w-[1.25rem]" />,
  },
  {
    badge: "Community · Inventors",
    text:
      "Owning cloud and DevOps strategy across Inventors Community products — architecting automated delivery pipelines, AWS environments and observability while guiding engineers on best practice.",
    name: "Cloud & DevOps Lead",
    role: "Inventors Community · Sep 2026 – Present",
    avatar: "IC",
    initials: true,
  },
];

export default function ExperienceSection() {
  return (
    <section id="credentials" className="home-section">
      <div className="container-x">
        <div className="glass panel-pad">
          <SectionHeader
            eyebrow="Credentials & Community"
            title="Certified, leading & giving back."
          />

          <div className="cred-grid">
            {credentials.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.07} className="h-full">
                <article className="cred-card card-hover h-full">
                  <div className="cred-top">
                    <span className="cred-badge">
                      {index === 0 ? (
                        <Award className="h-3.5 w-3.5" />
                      ) : (
                        <Users className="h-3.5 w-3.5" />
                      )}
                      {item.badge}
                    </span>
                    <Quote
                      className="h-[1.15rem] w-[1.15rem] shrink-0"
                      style={{ color: "#c5bff7" }}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="cred-text">{item.text}</p>

                  <div className="cred-person">
                    <span
                      className={`cred-avatar ${
                        item.initials ? "cred-avatar-init" : ""
                      }`}
                    >
                      {item.avatar}
                    </span>
                    <div className="min-w-0">
                      <div className="cred-name">{item.name}</div>
                      <div className="cred-role">{item.role}</div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="cred-foot">
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                <GraduationCap className="h-4 w-4 shrink-0 text-[var(--violet-deep)]" />
                <span>
                  {education.school} — {education.degree}, {education.field} ·{" "}
                  {education.start} – {education.end}
                </span>
              </span>
              <span className="inline-flex items-center gap-4">
                <Link href="/blog" className="link-arrow !text-[0.76rem]">
                  Read the blog
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/resume" className="link-arrow !text-[0.76rem]">
                  View résumé
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
