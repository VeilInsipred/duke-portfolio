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
    <div className="pt-[calc(var(--nav-height)+3.2rem)] pb-16 sm:pb-24">
      <div className="container-x">
        <Reveal>
          <Link href="/" className="link-arrow !text-[var(--muted)] hover:!text-mint">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <span className="eyebrow mt-8 block w-fit">Notes &amp; Write-ups</span>
          <h1 className="section-title mt-4 max-w-3xl">
            From the <span className="text-gradient">terminal</span>
          </h1>
          <p className="section-sub mt-5">
            Practical notes from building pipelines, infrastructure and
            observability — the decisions, the commands and the things that broke
            along the way.
          </p>
        </Reveal>

        {/* featured post */}
        <Reveal delay={0.06}>
          <Link
            href={`/blog/${featured.slug}`}
            className="glass card-hover group mt-10 grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip !border-mint/30 !bg-mint/10 !text-mint">
                  Latest
                </span>
                {featured.tags.map((tag) => (
                  <span key={tag} className="chip !text-[0.62rem]">
                    #{tag}
                  </span>
                ))}
              </div>
              <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.12] font-bold tracking-tight text-white transition-colors group-hover:text-mint">
                {featured.title}
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.68rem] text-[var(--muted)]">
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
              className="relative hidden min-h-[260px] overflow-hidden border-l border-white/[0.07] lg:block"
              style={{
                background: `radial-gradient(90% 90% at 70% 20%, ${featured.accent}30, transparent 60%), linear-gradient(160deg, #0c1623, #070c13)`,
              }}
              aria-hidden="true"
            >
              <div className="absolute inset-0 p-8 font-mono text-[0.74rem] leading-relaxed">
                <div className="flex items-center gap-1.5 border-b border-white/10 pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-white/45">deploy.yml</span>
                </div>
                <div className="mt-5 space-y-1.5 text-white/70">
                  <div>
                    <span className="text-mint">name:</span> ShipGate CI/CD
                  </div>
                  <div>
                    <span className="text-mint">on:</span> [push, pull_request]
                  </div>
                  <div className="text-white/40">jobs:</div>
                  <div className="pl-3">
                    <span className="text-sky">lint</span> →{" "}
                    <span className="text-sky">test</span> →{" "}
                    <span className="text-sky">build</span>
                  </div>
                  <div className="pl-3">
                    <span className="text-sky">scan</span> →{" "}
                    <span className="text-sky">push</span> →{" "}
                    <span className="text-sky">deploy</span>
                  </div>
                  <div className="pt-3 text-mint">✓ workflow passing</div>
                </div>
              </div>
            </div>
          </Link>
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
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
                      boxShadow: `0 0 16px ${post.accent}80`,
                    }}
                  />
                  <span className="font-mono text-[0.64rem] text-[var(--muted)]">
                    {formatPostDate(post.date)}
                  </span>
                </div>
                <h2 className="mt-4 text-[1.18rem] leading-snug font-bold tracking-tight text-white transition-colors group-hover:text-mint">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-[var(--muted)]">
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
