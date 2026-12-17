import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkshopDetailClient from "@/components/workshops/WorkshopDetailClient";
import { WORKSHOP_DETAILS } from "@/content/workshopsData";
import { createPageMetadata } from "@/lib/seo";

interface WorkshopDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(WORKSHOP_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkshopDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const workshop = WORKSHOP_DETAILS[slug];
  if (!workshop) {
    return createPageMetadata({
      title: "AI Workshop | MindLyft AI",
      description: "Free hands-on AI workshop at MindLyft AI in Akurdi, Pune.",
      path: `/ai-workshops/${slug}`,
      canonical: `/ai-workshops/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${workshop.title} Workshop in Pune | MindLyft AI`,
    description: workshop.description,
    path: `/ai-workshops/${slug}`,
    canonical: `/ai-workshops/${slug}`,
  });
}

export default async function WorkshopDetailPage({
  params,
}: WorkshopDetailPageProps) {
  const { slug } = await params;
  const workshop = WORKSHOP_DETAILS[slug];

  if (!workshop) {
    notFound();
  }

  return <WorkshopDetailClient workshop={workshop} />;
}
