import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Cpu, FileText, Layers } from "lucide-react";
import { blogPosts, formatBlogDate } from "@/lib/blogData";

export const metadata: Metadata = {
  title: "Blog — Engineerudu",
  description:
    "Engineering guides, open-source project breakdowns, and practical career advice from the Engineerudu community.",
};

export default function BlogPage() {
  return (
    <main className="w-full">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-14 md:pt-20 md:pb-16">
          <p className="animate-fade-rise text-sm font-semibold text-brand">Blog</p>
          <h1 className="animate-fade-rise-delay mt-2 text-[44px] md:text-[60px] tracking-[-0.055em] text-ink max-w-3xl leading-[1.02]">
            Guides for engineers who <span className="text-brand-gradient">build.</span>
          </h1>
          <p className="animate-fade-rise-delay-2 mt-4 text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Simple guides, good open-source projects, and ideas worth building for your portfolio and resume.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-14 pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card card-hover group overflow-hidden flex flex-col"
            >
              <div className="relative h-36 bg-gradient-to-br from-brand-soft via-white to-lime-50 border-b border-border flex items-end justify-between p-6">
                <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white border border-border shadow-sm text-brand">
                  {post.projects?.length ? <Cpu className="w-7 h-7" /> : <FileText className="w-7 h-7" />}
                </span>
                <div className="flex items-center gap-2">
                  {post.projects?.length ? (
                    <span className="rounded-full bg-white/90 border border-border px-2.5 py-1 text-[11px] font-semibold text-zinc-600">
                      {post.projects.length} GitHub projects
                    </span>
                  ) : null}
                  <span className="rounded-full bg-white/90 border border-border px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {formatBlogDate(post.publishedAt)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold text-zinc-900 group-hover:text-brand-dark transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 text-[15px] text-zinc-600 leading-relaxed flex-grow">{post.excerpt}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Read article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}

          {blogPosts.length % 2 === 1 && (
            <div className="rounded-[1.25rem] border border-dashed border-zinc-300 p-8 flex flex-col items-center justify-center text-center min-h-[320px]">
              <span className="grid place-items-center w-12 h-12 rounded-full bg-zinc-100 text-zinc-500">
                <Layers className="w-5 h-5" />
              </span>
              <h3 className="mt-4 font-semibold text-zinc-800">More articles coming soon</h3>
              <p className="mt-1.5 text-sm text-zinc-500 max-w-xs">
                More hardware guides, SQL tips, and project ideas are on the way.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
