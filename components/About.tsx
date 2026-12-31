import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { aboutStats } from "@/lib/content/experience";
import { siteConfig } from "@/lib/siteConfig";

const terminalLines: { prompt?: string; text: string; tone?: "muted" | "mint" | "sky" | "violet" | "amber" }[] = [
  { prompt: "$", text: "whoami" },
  { text: "duke — DevOps Engineer · Lagos, NG", tone: "muted" },
  { prompt: "$", text: "cat focus.yaml" },
  { text: "cloud: aws", tone: "sky" },
  { text: "iac: terraform", tone: "violet" },
  { text: "containers: [docker, kubernetes]", tone: "sky" },
  { text: "ci_cd: github-actions", tone: "mint" },
  { text: "observability: [prometheus, grafana]", tone: "amber" },
  { prompt: "$", text: "kubectl get leadership -o wide" },
  { text: "cloud-devops-lead         active", tone: "mint" },
  { text: "aws-sbt-technical-lead    active", tone: "mint" },
  { prompt: "$", text: 'echo "automate → observe → improve"', tone: "violet" },
];

const toneClass: Record<string, string> = {
  muted: "text-[var(--muted)]",
  mint: "text-mint",
  sky: "text-sky",
  violet: "text-violet",
  amber: "text-amber",
};

export default function About() {
  return (
    <section id="about" className="section-pad !pt-6">
      <div className="container-x">
        <Reveal>
          <div className="glass grid gap-10 p-6 sm:p-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:p-12">
            <div>
              <span className="eyebrow">About Me</span>
              <h2 className="section-title mt-4">
                Automating the path from{" "}
                <span className="text-gradient">commit to production</span>.
              </h2>
              <p className="mt-5 text-[0.98rem] leading-relaxed text-[var(--muted-strong)]">
                {siteConfig.bio}
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                Today I lead cloud and DevOps at Inventors Community and serve as
                Technical Lead for the AWS Student Builder Group at Bells
                University of Technology, where I organise hands-on cloud
                sessions and mentor student builders. I&apos;m also NVIDIA
                certified in building RAGs and LLMs.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {aboutStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-soft px-4 py-4 transition-colors hover:border-white/20"
                  >
                    <div className="text-[1.7rem] leading-none font-extrabold tracking-tight text-white">
                      {stat.value}
                    </div>
                    <div className="mono-label mt-2 !text-[0.58rem] leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/resume" className="btn btn-ghost !py-3">
                  More About Me
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a href={siteConfig.resumePdf} download className="link-arrow">
                  Download resume
                </a>
              </div>
            </div>

            {/* terminal window */}
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_65%_35%,rgba(94,234,212,0.14),transparent_65%)]"
                aria-hidden="true"
              />
              <div className="glass-soft relative overflow-hidden !rounded-3xl">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="font-mono text-[0.64rem] text-[var(--muted)]">
                    duke@cloud: ~/portfolio
                  </span>
                  <span className="font-mono text-[0.6rem] text-mint">zsh</span>
                </div>
                <div className="space-y-1.5 p-4 font-mono text-[0.72rem] leading-relaxed sm:p-5 sm:text-[0.78rem]">
                  {terminalLines.map((line, index) => (
                    <div key={index} className="break-words whitespace-pre-wrap">
                      {line.prompt ? (
                        <>
                          <span className="mr-2 text-mint">{line.prompt}</span>
                          <span className={toneClass[line.tone ?? ""] ?? "text-white"}>
                            {line.text}
                          </span>
                        </>
                      ) : (
                        <span className={toneClass[line.tone ?? "muted"]}>{line.text}</span>
                      )}
                    </div>
                  ))}
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-mint">$</span>
                    <span className="inline-block h-3.5 w-1.5 animate-pulse bg-mint/80" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
