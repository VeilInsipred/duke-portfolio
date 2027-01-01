"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import LogoIcon from "@/components/LogoIcon";
import { siteConfig } from "@/lib/siteConfig";

const trusted: { label: string; slug?: "aws" | "nvidia" }[] = [
  { label: "AWS Student Builder Group", slug: "aws" },
  { label: "Inventors Community" },
  { label: "Bells University" },
  { label: "NVIDIA Certified", slug: "nvidia" },
];

const floatTransition = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
});

export default function Hero() {
  const reduce = useReducedMotion();
  const float = (duration: number, delay = 0, y = 6) =>
    reduce
      ? undefined
      : { animate: { y: [0, -y, 0] }, transition: floatTransition(duration, delay) };

  return (
    <section id="home" className="hero">
      <div className="container-x">
        <div className="hero-panel glass">
          {/* Left: copy */}
          <div className="hero-copy">
            <motion.span
              className="eyebrow block"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              Hello, I&apos;m
            </motion.span>

            <motion.h1
              className="hero-name"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Duke Fredrick
              <br />
              Attah
            </motion.h1>

            <motion.p
              className="hero-role text-gradient"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              DevOps Engineer
            </motion.p>

            <motion.p
              className="hero-desc"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              I build pipelines that ship and cloud systems that stay up — turning
              manual deployments into automated, observable and reliable
              infrastructure on AWS, Kubernetes and Terraform.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 14 }}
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
                Download CV
                <ArrowDownToLine className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              className="hero-trusted"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              <p className="trusted-label">Trusted by teams &amp; communities</p>
              <div className="trusted-row">
                {trusted.map((item) => (
                  <span key={item.label} className="trusted-item">
                    {item.slug ? (
                      <LogoIcon slug={item.slug} title="" className="h-[1.05rem] w-[1.05rem]" />
                    ) : null}
                    {item.label}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: cutout portrait stage */}
          <motion.div
            className="hero-stage"
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-orb hero-orb" aria-hidden="true" />
            <div className="portrait-frame" aria-hidden="true" />

            <div className="portrait-wrap">
              <Image
                src="/duke-cutout.png"
                alt="Duke Fredrick Attah, DevOps Engineer"
                fill
                priority
                sizes="(max-width: 1023px) 420px, 535px"
                className="portrait-image"
              />
            </div>

            <motion.div className="float-card exp-badge" {...float(5.4, 0.2, 6)}>
              <div className="exp-value">
                1.5<span>+</span>
              </div>
              <div className="exp-label">
                Years of
                <br />
                Experience
              </div>
            </motion.div>

            <motion.div
              className="float-card sparkle-badge"
              aria-hidden="true"
              {...float(6, 0.8, 5)}
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
                <defs>
                  <linearGradient
                    id="hero-spark"
                    x1="2"
                    y1="2"
                    x2="22"
                    y2="22"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#6f7cf7" />
                    <stop offset="1" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z"
                  fill="url(#hero-spark)"
                />
              </svg>
            </motion.div>

            <motion.div className="float-card impact-card" {...float(5.8, 0.5, 6)}>
              <div className="impact-label">Release Velocity</div>
              <div className="impact-value">
                +120<span>%</span>
              </div>
              <svg
                viewBox="0 0 140 36"
                preserveAspectRatio="none"
                className="impact-spark"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="impact-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b83f7" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#8b83f7" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 30 C14 28 20 22 30 24 C42 26 48 18 60 20 C72 22 78 12 92 15 C104 18 112 8 124 10 C131 11 135 6 138 5 L138 36 L2 36 Z"
                  fill="url(#impact-fill)"
                />
                <path
                  d="M2 30 C14 28 20 22 30 24 C42 26 48 18 60 20 C72 22 78 12 92 15 C104 18 112 8 124 10 C131 11 135 6 138 5"
                  fill="none"
                  stroke="#7c6cf6"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
