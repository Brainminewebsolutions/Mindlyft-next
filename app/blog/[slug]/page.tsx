import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound, permanentRedirect } from "next/navigation";
import { buildAllSchemas, serializeJsonLd } from "@/lib/schema";
import { getPublishedPost, getRedirectTarget, postUrl, type Post } from "@/lib/posts";
import { describeDbError } from "@/lib/db";
import { sanitizePostHtml } from "@/lib/sanitize";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };

async function loadPost(slug: string): Promise<{ post: Post | null; error: string | null }> {
  try {
    return { post: await getPublishedPost(slug), error: null };
  } catch (cause) {
    console.error("[blog/article] Could not load published post.", cause);
    return { post: null, error: describeDbError(cause) };
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await loadPost(slug);
  if (!post) return { title: "AI Insights | MindLyft AI" };
  const canonical = post.canonical_url || postUrl(post);
  const description = post.meta_description || post.excerpt || undefined;
  const image = post.og_image_url || post.featured_image_url || undefined;
  return {
    title: post.meta_title || `${post.title} | MindLyft AI`,
    description,
    keywords: post.meta_keywords ? post.meta_keywords.split(",").map((item) => item.trim()).filter(Boolean) : undefined,
    alternates: { canonical },
    robots: post.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || description,
      url: canonical,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || description,
      images: image ? [image] : undefined,
    },
  };
}

async function BlogArticleContent({ params }: Props) {
  await connection();
  const { slug } = await params;
  const { post, error } = await loadPost(slug);
  if (!post && !error) {
    const target = await getRedirectTarget(slug).catch(() => null);
    if (target) permanentRedirect(target);
    notFound();
  }

  if (!post) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f8f7fb] px-5 text-[#312d63]">
        <div className="max-w-xl rounded-3xl border border-[#e7e4f6] bg-white p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c73cf]">MindLyft AI insights</p>
          <h1 className="mt-3 font-[family-name:var(--font-lora)] text-3xl font-semibold">Article unavailable</h1>
          <p className="mt-3 text-[#77749a]">We couldn’t load this article right now. Please try again shortly.</p>
          <Link href="/blog" className="mt-6 inline-flex rounded-full bg-[#534c9f] px-5 py-3 font-semibold text-white">Browse insights</Link>
        </div>
      </main>
    );
  }

  const schema = buildAllSchemas(post, post.custom_schemas);
  return (
    <main className="min-h-screen bg-[#f8f7fb] text-[#312d63]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <header className="border-b border-[#e7e4f6] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="font-semibold">MindLyft <span className="text-[#534c9f]">AI</span></Link>
          <Link href="/blog" className="text-sm font-semibold text-[#534c9f]">← All insights</Link>
        </div>
      </header>
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c73cf]">AI insights &amp; career guides</p>
        <h1 className="mt-4 font-[family-name:var(--font-lora)] text-4xl font-semibold leading-tight sm:text-6xl">{post.title}</h1>
        {post.excerpt && <p className="mt-5 text-lg leading-8 text-[#77749a]">{post.excerpt}</p>}
        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#77749a]">
          <span>By {post.author_name || "MindLyft AI"}</span>
          {post.published_at && <time dateTime={post.published_at}>{new Date(post.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>}
        </div>
        {post.featured_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.featured_image_url} alt={post.featured_image_alt} className="mt-9 max-h-[520px] w-full rounded-3xl object-cover" />
        )}
        <div className={`${styles.articleBody} mt-10`} dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.content_html) }} />
        {post.faqs.length > 0 && (
          <section className="mt-12 border-t border-[#e7e4f6] pt-8">
            <h2 className="font-[family-name:var(--font-lora)] text-2xl font-semibold">Frequently asked questions</h2>
            <div className="mt-5 space-y-5">
              {post.faqs.map((faq, index) => (
                <div key={`${faq.question}-${index}`} className="rounded-2xl border border-[#e7e4f6] bg-white p-5">
                  <h3 className="font-semibold">{faq.question}</h3>
                  <p className="mt-2 leading-7 text-[#77749a]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <Link href="/blog" className="mt-12 inline-flex rounded-full bg-[#534c9f] px-5 py-3 font-semibold text-white hover:bg-[#403a82]">Back to insights</Link>
      </article>
    </main>
  );
}

export default function BlogArticlePage({ params }: Props) {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#f8f7fb] px-5 text-[#77749a]">Loading article…</main>}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
