"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, ShieldCheck } from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import LogoIcon from "@/components/LogoIcon";
import { siteConfig } from "@/lib/siteConfig";

const stack = [
  { slug: "aws", name: "AWS" },
  { slug: "docker", name: "Docker" },
  { slug: "kubernetes", name: "Kubernetes" },
  { slug: "terraform", name: "Terraform" },
  { slug: "githubactions", name: "Actions" },
  { slug: "prometheus", name: "Prometheus" },
  { slug: "grafana", name: "Grafana" },
] as const;

const floatTransition = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
});

export default function Hero() {
  const reduce = useReducedMotion();
  const float = (duration: number, delay = 0, y = 7) =>
    reduce
      ? undefined
      : { animate: { y: [0, -y, 0] }, transition: floatTransition(duration, delay) };

  return (
    <section id="home" className="hero">
      <HeroBackground />

      <div className="container-x hero-content">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">Hello, I&apos;m</span>
            </motion.div>

            <motion.h1
              className="hero-name mt-5"
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block">Duke Fredrick</span>
              <span className="block">Attah</span>
            </motion.h1>

            <motion.p
              className="hero-role text-gradient"
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              DevOps Engineer
            </motion.p>

            <motion.p
              className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.04rem]"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              I turn manual deployments into automated, observable and reliable
              systems — building CI/CD pipelines, cloud infrastructure as code
              and monitoring that catches issues before users do.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href="/#projects" className="btn btn-primary">
                View My Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.resumePdf}
                download="Duke-Fredrick-Attah-Resume.pdf"
                className="btn btn-ghost"
              >
                <ArrowDownToLine className="h-4 w-4" />
                Download CV
              </a>
            </motion.div>

            <motion.div
              className="mt-10"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              <p className="mono-label mb-3">Core stack</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {stack.map((tool) => (
                  <span
                    key={tool.slug}
                    className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-[var(--muted)]"
                  >
                    <LogoIcon slug={tool.slug} className="h-[1.05rem] w-[1.05rem]" />
                    {tool.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: portrait stage */}
          <motion.div
            className="hero-photo-wrap relative mx-auto w-full max-w-[380px] lg:max-w-none"
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-stage">
              <div
                className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-[46%] left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.18),transparent_65%)]"
                aria-hidden="true"
              />

              <div className="relative z-[1] flex items-center gap-2 pr-36 xl:pr-0">
                <span className="pulse-dot shrink-0" />
                <span className="font-mono text-[0.64rem] leading-snug tracking-[0.12em] text-[var(--muted-strong)] uppercase">
                  {siteConfig.availability}
                </span>
              </div>

              <div className="relative z-[2] mt-7 mb-16 flex justify-center">
                <div className="photo-frame">
                  <div className="photo-frame-inner">
                    <Image
                      src="/duke.jpg"
                      alt="Portrait of Duke Fredrick Attah"
                      fill
                      priority
                      sizes="(max-width: 640px) 230px, 258px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* top-right floating badge */}
              <motion.div
                className="float-card top-3 right-2 px-3.5 py-2.5 sm:top-5 sm:right-3"
                {...float(5.4, 0.2, 6)}
              >
                <div className="text-[1.45rem] leading-none font-extrabold tracking-tight text-white">
                  1.5<span className="text-mint">+</span>
                </div>
                <div className="mono-label mt-1.5 !text-[0.56rem]">Years Experience</div>
              </motion.div>

              {/* bottom-left: AWS SBC */}
              <motion.div
                className="float-card bottom-3 left-1 flex items-center gap-3 px-3.5 py-3 sm:bottom-5 sm:-left-2"
                {...float(6.2, 0.6, 6)}
              >
                <span className="icon-tile !h-10 !w-10 !rounded-xl">
                  <LogoIcon slug="aws" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.8rem] leading-tight font-semibold text-white">
                    Technical Lead
                  </p>
                  <p className="mt-0.5 max-w-[150px] font-mono text-[0.56rem] leading-snug text-[var(--muted)]">
                    AWS Student Builder Group
                  </p>
                </div>
              </motion.div>

              {/* bottom-right: NVIDIA */}
              <motion.div
                className="float-card right-1 bottom-[4.6rem] flex items-center gap-3 px-3.5 py-3 sm:right-0 sm:bottom-[5.2rem]"
                {...float(5.8, 1.1, 6)}
              >
                <span className="icon-tile !h-10 !w-10 !rounded-xl">
                  <LogoIcon slug="nvidia" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.8rem] leading-tight font-semibold text-white">
                    NVIDIA Certified
                  </p>
                  <p className="mt-0.5 font-mono text-[0.56rem] text-[var(--muted)]">
                    Building RAGs &amp; LLMs
                  </p>
                </div>
              </motion.div>

              <div className="relative z-[1] mt-2 flex items-center justify-between gap-2 rounded-2xl border border-white/[0.07] bg-black/25 px-3.5 py-2.5 font-mono text-[0.62rem] text-[var(--muted)]">
                <span className="flex items-center gap-1.5 text-mint">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  pipeline: passing
                </span>
                <span className="hidden sm:inline">deploy → verified</span>
                <span className="text-white/30">● live</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
