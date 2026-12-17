import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { describeDbError } from "@/lib/db";
import { getPublishedPostsPage } from "@/lib/posts";

export const metadata: Metadata = {
  title: "AI Insights & Career Guides | MindLyft AI",
  description: "Explore practical AI, data analytics, cybersecurity, and career insights from MindLyft AI.",
  alternates: { canonical: "/blog" },
};

async function PublishedPosts() {
  await connection();
  let result: Awaited<ReturnType<typeof getPublishedPostsPage>> | null = null;
  let error = "";
  try {
    result = await getPublishedPostsPage(1, 12);
  } catch (cause) {
    error = describeDbError(cause);
    console.error("[blog] Could not load published posts.", cause);
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[#e7e4f6] bg-white p-8 text-sm text-[#77749a]" role="status">
        The blog is being set up. Posts will appear here once the admin database is configured.
      </div>
    );
  }
  if (!result?.posts.length) {
    return (
      <div className="rounded-2xl border border-[#e7e4f6] bg-white p-8 text-[#77749a]">
        No articles have been published yet. Check back soon.
      </div>
    );
  }
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {result.posts.map((post) => (
        <article key={post.id} className="overflow-hidden rounded-3xl border border-[#e7e4f6] bg-white shadow-[0_12px_42px_rgba(49,45,99,0.07)]">
          <Link href={`/blog/${post.slug}`} className="group block">
            {post.featured_image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.featured_image_url} alt={post.featured_image_alt} className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
            ) : (
              <div className="h-56 bg-gradient-to-br from-[#e7e4f6] to-[#f8f7fb]" />
            )}
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7c73cf]">
                {new Date(post.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-lora)] text-2xl font-semibold leading-snug group-hover:text-[#534c9f]">{post.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#77749a]">{post.excerpt}</p>
              <span className="mt-5 inline-flex font-semibold text-[#534c9f]">Read article <span aria-hidden="true" className="ml-2">→</span></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#f8f7fb] text-[#312d63]">
      <header className="border-b border-[#e7e4f6] bg-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 font-semibold" aria-label="MindLyft AI home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/mindlyft-emblem.png" alt="" width={38} height={38} />
            <span>MindLyft <span className="text-[#534c9f]">AI</span></span>
          </Link>
          <nav className="flex items-center gap-5 text-sm font-medium">
            <Link href="/blog" className="text-[#534c9f]">Insights</Link>
            <Link href="/courses" className="hover:text-[#534c9f]">Explore courses</Link>
            <Link href="/contact" className="rounded-full bg-[#534c9f] px-4 py-2 text-white hover:bg-[#403a82]">Talk to us</Link>
          </nav>
        </div>
      </header>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#312d63] via-[#403a82] to-[#534c9f] px-5 py-20 text-white sm:px-8 sm:py-28">
        <div aria-hidden="true" className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#b9b2f3]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d9d5ff]">MindLyft AI journal</p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-lora)] text-4xl font-semibold leading-tight sm:text-6xl">Ideas for a future built with AI.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">Practical perspectives on AI, data, cybersecurity, and the skills shaping tomorrow’s careers.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <Suspense fallback={<div className="rounded-2xl border border-[#e7e4f6] bg-white p-8 text-[#77749a]" role="status">Loading insights…</div>}>
          <PublishedPosts />
        </Suspense>
      </section>
    </main>
  );
}
