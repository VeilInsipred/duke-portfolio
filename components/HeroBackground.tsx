"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import LogoIcon from "@/components/LogoIcon";
import { logos } from "@/lib/logos";

const LogoField = dynamic(() => import("@/components/three/LogoField"), {
  ssr: false,
  loading: () => null,
});

const fallbackSlugs = [
  "aws",
  "docker",
  "kubernetes",
  "terraform",
  "githubactions",
  "prometheus",
  "grafana",
  "linux",
  "helm",
  "python",
  "jenkins",
  "ansible",
];

function StaticBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_78%_18%,rgba(94,234,212,0.16),transparent_65%),radial-gradient(700px_500px_at_10%_70%,rgba(99,102,241,0.18),transparent_65%)]" />
      <div className="absolute top-[8%] right-[4%] flex w-[46%] flex-wrap justify-end gap-4 opacity-25 blur-[1px] sm:gap-6">
        {fallbackSlugs.map((slug, i) => {
          const logo = logos.find((l) => l.slug === slug);
          if (!logo) return null;
          return (
            <div
              key={slug}
              className="flex h-20 w-16 flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-[#0b1522]/90 sm:h-24 sm:w-20"
              style={{ transform: `rotate(${(i % 5) * 4 - 8}deg)` }}
            >
              <LogoIcon slug={slug} className="h-7 w-7" />
              <span className="font-mono text-[0.5rem] text-white/70">
                {logo.name.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function HeroBackground() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Phones get the lightweight CSS backdrop instead of downloading and
  // rendering the three.js scene.
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="hero-canvas" ref={ref} aria-hidden="true">
      {reduce || compact ? <StaticBackdrop /> : <LogoField active={active} />}
    </div>
  );
}
