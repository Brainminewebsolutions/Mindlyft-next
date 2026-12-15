import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgramDetailClient from "@/components/course/ProgramDetailClient";
import { PROGRAMS_BY_SLUG } from "@/content/programsData";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

interface CourseSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(PROGRAMS_BY_SLUG).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CourseSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS_BY_SLUG[slug];

  if (!program) {
    return createPageMetadata({
      title: "Course Not Found | MindLyft AI",
      description: "Explore MindLyft AI programs and certifications.",
      path: `/courses/${slug}`,
    });
  }

  const pagePath = `/courses/${program.slug}`;
  return createPageMetadata({
    title: program.metaTitle,
    description: program.metaDescription,
    path: pagePath,
    canonical: pagePath,
  });
}

export default async function CourseSlugPage({ params }: CourseSlugPageProps) {
  const { slug } = await params;
  const program = PROGRAMS_BY_SLUG[slug];

  if (!program) {
    notFound();
  }

  const pagePath = `/courses/${program.slug}`;
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: program.title, path: pagePath },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProgramDetailClient program={program} />
    </>
  );
}
