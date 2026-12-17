import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import { getPostById } from "@/lib/posts";
import { sanitizePostHtml } from "@/lib/sanitize";
import { isUuid } from "../../_actions/validation";
import styles from "../../../blog/blog.module.css";

// Staff-only preview for saved drafts and published posts.
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const post = await getPostById(id);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[#f8f7fb] text-[#312d63]">
      <header className="flex items-center justify-between gap-4 bg-[#312d63] px-5 py-3 text-sm text-white sm:px-8">
        <span>Preview{post.status === "draft" ? " · Draft, not public" : " · Published"}</span>
        <Link href={`/admin/posts/${post.id}/`} className="font-semibold text-white underline underline-offset-4">
          ← Back to editor
        </Link>
      </header>
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c73cf]">MindLyft AI insights</p>
        <h1 className="mt-4 font-[family-name:var(--font-lora)] text-4xl font-semibold leading-tight sm:text-6xl">{post.title}</h1>
        {post.excerpt && <p className="mt-5 text-lg leading-8 text-[#77749a]">{post.excerpt}</p>}
        {post.featured_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.featured_image_url} alt={post.featured_image_alt} className="mt-8 max-h-[520px] w-full rounded-3xl object-cover" />
        )}
        <div className={`${styles.articleBody} mt-10`} dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.content_html) }} />
      </article>
    </main>
  );
}
