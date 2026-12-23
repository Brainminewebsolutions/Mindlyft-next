const STATIC_LANDING_SLUGS = [
  "agentic-ai",
  "ai-security",
  "cloud-computing",
  "cybersecurity-advanced-60-hour-course",
  "cybersecurity-beginner-40-hour-course",
  "cybersecurity-complete-100-hours-course",
  "cybersecurity-complete-100-hours-course-v2",
  "cybersecurity-complete-100-hours-course-v3",
  "data-analytics",
  "deep-learning",
  "ethical-hacking",
  "fullstack-cyber",
  "soc-analyst",
];

const nextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    inlineCss: true,
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return STATIC_LANDING_SLUGS.flatMap((slug) => [
      { source: `/${slug}`, destination: `/${slug}/index.html` },
      { source: `/${slug}.html`, destination: `/${slug}/index.html` },
      { source: `/${slug}/thank-you`, destination: `/${slug}/thank-you.html` },
    ]);
  },
};

export default nextConfig;
