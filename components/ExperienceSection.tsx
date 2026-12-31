import {
  Award,
  Briefcase,
  GraduationCap,
  Users,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import LogoIcon from "@/components/LogoIcon";
import {
  certifications,
  education,
  experience,
} from "@/lib/content/experience";

const leadership = [
  {
    role: "Cloud & DevOps Lead",
    org: "Inventors Community",
    period: "Sep 2026 – Present",
    accent: "#5eead4",
  },
  {
    role: "Technical Lead",
    org: "AWS Student Builder Group, Bells University of Technology",
    period: "Jul 2026 – Present",
    accent: "#ff9900",
  },
  {
    role: "Core Team Member",
    org: "AWS Student Builder Group",
    period: "Community & events",
    accent: "#60a5fa",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Experience & Credentials"
          title={
            <>
              Where I&apos;ve been{" "}
              <span className="text-gradient">building &amp; leading</span>
            </>
          }
          sub="Hands-on engineering, technical leadership and a track record of shipping — backed by certifications and an ongoing IT degree."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* timeline */}
          <div className="grid gap-4">
            {experience.map((entry, index) => (
              <Reveal key={entry.company} delay={index * 0.07}>
                <article className="glass p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="icon-tile !h-11 !w-11 !rounded-xl">
                        {entry.logo ? (
                          <LogoIcon slug={entry.logo} className="h-5 w-5" />
                        ) : (
                          <Briefcase
                            className="h-5 w-5"
                            style={{ color: entry.accent }}
                          />
                        )}
                      </span>
                      <div>
                        <h3 className="text-[1.02rem] leading-snug font-bold text-white">
                          {entry.company}
                        </h3>
                        <p className="mt-1 font-mono text-[0.66rem] text-[var(--muted)]">
                          {entry.location}
                          {entry.mode ? ` · ${entry.mode}` : ""}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="chip">
                        {entry.start} – {entry.end}
                      </span>
                      <p className="mt-1.5 font-mono text-[0.62rem] text-[var(--muted)]">
                        {entry.duration}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-5 border-l border-white/10 pl-4 sm:pl-5">
                    {entry.roles.map((role) => (
                      <div key={`${role.title}-${role.start}`} className="relative">
                        <span
                          className="absolute top-[0.42rem] -left-[1.42rem] h-2.5 w-2.5 rounded-full border-2 border-[#0a1119] sm:-left-[1.67rem]"
                          style={{
                            background: entry.accent,
                            boxShadow: `0 0 12px ${entry.accent}aa`,
                          }}
                        />
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <h4 className="text-[0.95rem] font-semibold text-white">
                            {role.title}
                          </h4>
                          {role.type ? (
                            <span className="font-mono text-[0.62rem] text-[var(--muted)]">
                              · {role.type}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 font-mono text-[0.66rem] text-[var(--muted)]">
                          {role.start} – {role.end}
                          {role.duration ? ` · ${role.duration}` : ""}
                        </p>
                        <ul className="mt-2.5 grid gap-1.5">
                          {role.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-2 text-[0.86rem] leading-relaxed text-[var(--muted)]"
                            >
                              <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-mint/70" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* credentials */}
          <div className="grid content-start gap-4">
            <Reveal delay={0.05}>
              <div className="glass relative overflow-hidden p-5 sm:p-6">
                <div
                  className="pointer-events-none absolute -top-16 -right-10 h-44 w-44 rounded-full opacity-25 blur-3xl"
                  style={{ background: "#76b900" }}
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between">
                  <span className="mono-label flex items-center gap-2 !text-white/70">
                    <Award className="h-3.5 w-3.5 text-mint" />
                    Certification
                  </span>
                  <span className="chip !border-[#76b900]/40 !bg-[#76b900]/10 !text-[#a3e635]">
                    NVIDIA Certified
                  </span>
                </div>
                {certifications.map((cert) => (
                  <div key={cert.name} className="relative mt-4 flex items-start gap-4">
                    <span className="icon-tile !h-12 !w-12 !rounded-2xl !border-[#76b900]/30 !bg-[#76b900]/10">
                      <LogoIcon slug="nvidia" className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-[1.02rem] leading-snug font-bold text-white">
                        Building RAGs &amp; LLMs
                      </h3>
                      <p className="mt-1 font-mono text-[0.66rem] text-[var(--muted)]">
                        {cert.issuer} · Certificate of Competence
                      </p>
                      <p className="mt-2.5 text-[0.85rem] leading-relaxed text-[var(--muted)]">
                        {cert.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass p-5 sm:p-6">
                <span className="mono-label flex items-center gap-2 !text-white/70">
                  <GraduationCap className="h-4 w-4 text-sky" />
                  Education
                </span>
                <h3 className="mt-4 text-[1.02rem] leading-snug font-bold text-white">
                  {education.school}
                </h3>
                <p className="mt-1.5 text-[0.9rem] text-[var(--muted-strong)]">
                  {education.degree}, {education.field}
                </p>
                <p className="mt-1 font-mono text-[0.66rem] text-[var(--muted)]">
                  {education.start} – {education.end}
                </p>
                <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                  <p className="mono-label !text-[0.58rem]">Activities &amp; societies</p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                    {education.activities}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass p-5 sm:p-6">
                <span className="mono-label flex items-center gap-2 !text-white/70">
                  <Users className="h-4 w-4 text-violet" />
                  Community &amp; Leadership
                </span>
                <ul className="mt-4 grid gap-3.5">
                  {leadership.map((item) => (
                    <li key={`${item.role}-${item.org}`} className="flex gap-3">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{
                          background: item.accent,
                          boxShadow: `0 0 10px ${item.accent}99`,
                        }}
                      />
                      <div>
                        <p className="text-[0.88rem] leading-snug font-semibold text-white">
                          {item.role}
                        </p>
                        <p className="mt-0.5 text-[0.8rem] leading-relaxed text-[var(--muted)]">
                          {item.org}
                        </p>
                        <p className="mt-0.5 font-mono text-[0.62rem] text-[var(--muted)]">
                          {item.period}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
