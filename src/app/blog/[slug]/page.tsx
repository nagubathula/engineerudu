import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { blogPosts, formatBlogDate, getPostBySlug } from "@/lib/blogData";
import { buildOutline, parseMarkdown } from "@/lib/markdown";
import { MarkdownBlocks } from "@/components/Markdown";
import { BlogToc, CopyLinkButton, ReadingProgressBar } from "@/components/BlogReaderExtras";
import { GithubIcon } from "@/components/icons";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article not found — Engineerudu" };
  }
  return {
    title: `${post.title} — Engineerudu`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const blocks = parseMarkdown(post.content);
  const outline = buildOutline(blocks).filter((item) => item.level === 2);

  return (
    <main className="w-full">
      <ReadingProgressBar />

      {/* Article Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 pt-10 pb-12 md:pt-14 md:pb-14">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-medium text-zinc-500">
            <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold text-brand-dark">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> {formatBlogDate(post.publishedAt)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-[32px] sm:text-[42px] md:text-[48px] tracking-[-0.045em] leading-[1.08] text-ink max-w-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg text-zinc-600 max-w-3xl leading-relaxed">{post.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-ink text-white text-xs font-semibold">
                {post.author.name.charAt(0).toLowerCase()}
              </span>
              <div className="text-sm leading-tight">
                <p className="font-semibold text-ink">{post.author.name}</p>
                <p className="text-xs text-zinc-500">{post.author.role}</p>
              </div>
            </div>

            <CopyLinkButton />
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-white/80 px-2.5 py-0.5 text-xs font-medium text-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Content + Sticky TOC */}
      <div className="max-w-6xl mx-auto px-5 py-12 pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-12">
        <article className="min-w-0 max-w-[760px]">
          {post.projects && post.projects.length > 0 && (
            <section className="mb-10" aria-label="Projects featured in this guide">
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Projects in this guide
                </p>
                <span className="font-mono text-xs text-zinc-400">{post.projects.length} repos</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {post.projects.map((proj) => (
                  <div key={proj.repo} className="card p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-base font-semibold text-ink">{proj.name}</h2>
                        <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand-dark shrink-0">
                          {proj.lane.split("/")[0].trim()}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-zinc-500">{proj.repo}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-zinc-100 flex items-center justify-between gap-2 text-xs font-medium">
                      <a
                        href={`#${proj.sectionId}`}
                        className="inline-flex items-center gap-1 text-zinc-600 hover:text-ink transition-colors"
                      >
                        Read more <ArrowDownRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand-dark hover:text-brand transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        GitHub
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="text-[16.5px] leading-[1.78] text-zinc-700">
            <MarkdownBlocks blocks={blocks} />
          </div>

          <div className="mt-14 card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-xl font-semibold text-ink">Want to keep learning?</h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Read more posts or try our free Python, SQL and Git courses in Tenglish.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-zinc-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> More posts
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
              >
                Browse courses <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>

        <aside className="hidden lg:block print:hidden">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto thin-scrollbar flex flex-col gap-6 pr-1">
            <BlogToc items={outline} />

            {post.projects && post.projects.length > 0 && (
              <div className="rounded-xl border border-border bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">GitHub repos</p>
                <div className="mt-3 flex flex-col gap-1">
                  {post.projects.map((proj) => (
                    <a
                      key={proj.repo}
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-ink transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <GithubIcon className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        <span className="truncate">{proj.repo}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
