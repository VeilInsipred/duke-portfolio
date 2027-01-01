import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { formatPostDate, getPost, posts, sortedPosts } from "@/lib/content/posts";
import { siteConfig } from "@/lib/siteConfig";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);
  const others = sortedPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="subpage">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="glass panel-pad">
              <Link
                href="/blog"
                className="link-arrow !text-[var(--muted)] hover:!text-[var(--violet-deep)]"
              >
                <ArrowLeft className="h-4 w-4" />
                All posts
              </Link>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="chip !text-[0.62rem]"
                    style={{
                      color: post.accent,
                      borderColor: `${post.accent}33`,
                      background: `${post.accent}10`,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <h1 className="section-title mt-4 !text-[clamp(1.9rem,4.4vw,2.95rem)]">
                {post.title}
              </h1>
              <p className="mt-4 text-[1rem] leading-relaxed text-[var(--muted-strong)]">
                {post.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/70 pb-5 font-mono text-[0.66rem] text-[var(--muted)]">
                <span
                  className="h-1 w-8 rounded-full"
                  style={{ background: post.accent }}
                />
                <span>{formatPostDate(post.date)}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
                <span>by {siteConfig.name}</span>
              </div>

              <article className="prose-post mt-7">
                <Post />
              </article>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass-soft home-section flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-3">
                <span className="logo-mark">D</span>
                <div>
                  <p className="text-[0.9rem] font-semibold text-[#15151f]">
                    Written by {siteConfig.name}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] text-[var(--muted)]">
                    DevOps Engineer · Lagos, Nigeria
                  </p>
                </div>
              </div>
              <Link href="/#contact" className="link-arrow">
                Work with me
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="home-section">
            <span className="eyebrow">Keep Reading</span>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="glass card-hover group flex flex-col p-5"
                >
                  <span className="font-mono text-[0.62rem] text-[var(--muted)]">
                    {formatPostDate(other.date)} · {other.readingTime}
                  </span>
                  <span className="mt-2 text-[0.96rem] leading-snug font-bold text-[#15151f] transition-colors group-hover:text-[var(--violet-deep)]">
                    {other.title}
                  </span>
                  <span className="link-arrow mt-4 !text-[0.78rem]">
                    Read article
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
