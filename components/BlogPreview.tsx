import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { formatPostDate, sortedPosts } from "@/lib/content/posts";

export default function BlogPreview() {
  const latest = sortedPosts.slice(0, 3);

  return (
    <section id="blog" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Notes & Write-ups"
          title={
            <>
              From the <span className="text-gradient">terminal</span>
            </>
          }
          sub="Practical write-ups from the projects I build — pipelines, Terraform, Kubernetes and lessons from shipping real products."
          action={{ label: "View All Posts", href: "/blog" }}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {latest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="glass card-hover group flex h-full flex-col p-6"
              >
                <span
                  className="h-1 w-10 rounded-full"
                  style={{
                    background: post.accent,
                    boxShadow: `0 0 16px ${post.accent}80`,
                  }}
                />
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.64rem] text-[var(--muted)]">
                  <span>{formatPostDate(post.date)}</span>
                  <span className="text-white/20">/</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="mt-3 text-[1.08rem] leading-snug font-bold tracking-tight text-white transition-colors group-hover:text-mint">
                  {post.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[0.87rem] leading-relaxed text-[var(--muted)]">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="chip !text-[0.62rem]">
                      #{tag}
                    </span>
                  ))}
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
    </section>
  );
}
