import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { formatPostDate, sortedPosts } from "@/lib/content/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Write-ups by Duke Fredrick Attah on CI/CD, Terraform, Kubernetes observability, Linux automation and building real web products.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = sortedPosts;

  return (
    <div className="subpage">
      <div className="container-x">
        <Reveal>
          <div className="glass panel-pad">
            <Link
              href="/"
              className="link-arrow !text-[var(--muted)] hover:!text-[var(--violet-deep)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
            <span className="eyebrow mt-6 flex w-fit">Notes &amp; Write-ups</span>
            <h1 className="section-title mt-3 max-w-3xl">
              From the <span className="text-gradient">terminal</span>
            </h1>
            <p className="section-sub mt-4">
              Practical notes from building pipelines, infrastructure and
              observability — the decisions, the commands and the things that
              broke along the way.
            </p>
          </div>
        </Reveal>

        {/* featured post */}
        <Reveal delay={0.05}>
          <Link
            href={`/blog/${featured.slug}`}
            className="glass card-hover group home-section grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="chip font-semibold"
                  style={{
                    color: featured.accent,
                    background: `${featured.accent}12`,
                    borderColor: `${featured.accent}30`,
                  }}
                >
                  Latest
                </span>
                {featured.tags.map((tag) => (
                  <span key={tag} className="chip !text-[0.62rem]">
                    #{tag}
                  </span>
                ))}
              </div>
              <h2 className="mt-5 text-[clamp(1.45rem,3vw,2.05rem)] leading-[1.14] font-bold tracking-tight text-[#15151f] transition-colors group-hover:text-[var(--violet-deep)]">
                {featured.title}
              </h2>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-[var(--muted-strong)]">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.66rem] text-[var(--muted)]">
                <span>{formatPostDate(featured.date)}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {featured.readingTime}
                </span>
              </div>
              <span className="link-arrow mt-6">
                Read article
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div
              className="relative hidden min-h-[260px] overflow-hidden border-l border-white/70 lg:block"
              style={{
                background: `radial-gradient(90% 90% at 70% 20%, ${featured.accent}24, transparent 62%), linear-gradient(160deg, #fdfcff, #f0eff8)`,
              }}
              aria-hidden="true"
            >
              <div className="absolute inset-0 p-8 font-mono text-[0.74rem] leading-relaxed">
                <div className="flex items-center gap-1.5 border-b border-[rgba(28,28,48,0.07)] pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b60]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffc14d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#45c760]" />
                  <span className="ml-2 text-[#7b7c94]">deploy.yml</span>
                </div>
                <div className="mt-5 space-y-1.5 text-[#4c4d62]">
                  <div>
                    <span className="text-[#6d5be6]">name:</span> ShipGate CI/CD
                  </div>
                  <div>
                    <span className="text-[#6d5be6]">on:</span> [push, pull_request]
                  </div>
                  <div className="text-[#a7a8bc]">jobs:</div>
                  <div className="pl-3">
                    <span className="text-[#2f5cc7]">lint</span> →{" "}
                    <span className="text-[#2f5cc7]">test</span> →{" "}
                    <span className="text-[#2f5cc7]">build</span>
                  </div>
                  <div className="pl-3">
                    <span className="text-[#2f5cc7]">scan</span> →{" "}
                    <span className="text-[#2f5cc7]">push</span> →{" "}
                    <span className="text-[#2f5cc7]">deploy</span>
                  </div>
                  <div className="pt-3 text-[#127a5f]">✓ workflow passing</div>
                </div>
              </div>
            </div>
          </Link>
        </Reveal>

        <div className="home-section grid gap-[0.95rem] md:grid-cols-2">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.06} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="glass card-hover group flex h-full flex-col p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="h-1 w-10 rounded-full"
                    style={{
                      background: post.accent,
                      boxShadow: `0 0 14px ${post.accent}55`,
                    }}
                  />
                  <span className="font-mono text-[0.64rem] text-[var(--muted)]">
                    {formatPostDate(post.date)}
                  </span>
                </div>
                <h2 className="mt-4 text-[1.18rem] leading-snug font-bold tracking-tight text-[#15151f] transition-colors group-hover:text-[var(--violet-deep)]">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-[0.88rem] leading-relaxed text-[var(--muted)]">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="chip !text-[0.62rem]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] text-[var(--muted)]">
                    <Clock className="h-3 w-3" />
                    {post.readingTime}
                  </span>
                </div>
                <span className="link-arrow mt-5">
                  Read article
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
