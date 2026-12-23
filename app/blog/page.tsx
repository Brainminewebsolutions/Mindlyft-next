import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { describeDbError } from "@/lib/db";
import { getPublishedPostsPage } from "@/lib/posts";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import styles from "./blog.module.css";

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
      {result.posts.map((post, index) => (
        <article
          key={post.id}
          style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}
          className={`${styles.articleCard} ${styles.reveal} overflow-hidden rounded-3xl border border-[#e7e4f6] bg-white shadow-[0_12px_42px_rgba(49,45,99,0.07)]`}
        >
          <Link href={`/blog/${post.slug}`} className="group block">
            {post.featured_image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.featured_image_url} alt={post.featured_image_alt} className={`${styles.articleImage} h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]`} />
            ) : (
              <div className="h-56 bg-gradient-to-br from-[#e7e4f6] to-[#f8f7fb]" />
            )}
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7c73cf]">
                {new Date(post.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug group-hover:text-[#534c9f]">{post.title}</h2>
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
    <>
      <Suspense fallback={<div className="h-[74px] bg-white" aria-hidden="true" />}>
        <Navbar />
      </Suspense>
      <main className="min-h-screen bg-[#f8f7fb] text-[#312d63]">
      <section className={`${styles.blogHero} relative overflow-hidden bg-gradient-to-br from-[#312d63] via-[#403a82] to-[#534c9f] px-5 py-12 text-white sm:px-8 sm:py-16`}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#b9b2f3]/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#8f86e8]/15 blur-3xl" />
        <div className={`${styles.reveal} relative mx-auto max-w-7xl`}>
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#e7e4f6] backdrop-blur-sm">
            MindLyft AI Journal
          </span>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-lora)] text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Ideas for a future built with AI.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Practical perspectives on AI, data, cybersecurity, and the skills shaping tomorrow’s careers.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <Suspense fallback={<div className="rounded-2xl border border-[#e7e4f6] bg-white p-8 text-[#77749a]" role="status">Loading insights…</div>}>
          <PublishedPosts />
        </Suspense>
      </section>
      </main>
      <Footer />
    </>
  );
}
