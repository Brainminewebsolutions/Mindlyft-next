import type { Metadata } from "next";

const SITE_NAME = "MindLyft AI";
const DEFAULT_SITE_URL = "https://mindlyftai.com";

function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

function resolveSiteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  const baseUrl = getSiteUrl();

  return normalizedPath === "/" ? baseUrl : `${baseUrl}${normalizedPath}`;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  canonical?: string;
}

/**
 * Builds Next.js Metadata with canonical and social tags for a route page.
 */
export function createPageMetadata({
  title,
  description,
  path = "/",
  canonical,
}: PageMetadataOptions): Metadata {
  const canonicalTarget = (canonical && canonical.trim()) || path;
  const resolvedCanonical = resolveSiteUrl(canonicalTarget);
  const resolvedUrl = resolveSiteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: resolvedCanonical,
    },
    openGraph: {
      title,
      description,
      url: resolvedUrl,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path?: string;
  url?: string;
}

export interface BreadcrumbListSchema {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item?: string;
  }>;
}

/**
 * Generates Schema.org BreadcrumbList JSON-LD structured data.
 */
export function getBreadcrumbSchema(
  items: BreadcrumbItem[]
): BreadcrumbListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => {
      const target = entry.url ?? entry.path;

      return {
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        ...(target ? { item: resolveSiteUrl(target) } : {}),
      };
    }),
  };
}
