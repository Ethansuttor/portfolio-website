import type { MetadataRoute } from "next";
import { AI_POLICY_HREF, AI_POLICY_UPDATED } from "@/lib/aiPolicy";
import { allProjects } from "@/lib/projects";
import { BUILD_LOG_HREF, SITE_URL } from "@/lib/site";
import { BUILD_LOG_MODIFIED, PROJECTS_LAST_MODIFIED, SITE_LAST_MODIFIED } from "@/lib/seo";

/**
 * Generated at build time from the same data the pages render.
 *
 * Every `lastModified` is a real content date (a project's dateModified, the
 * newest build log entry), never the build time: stamping every URL on each
 * deploy tells crawlers the whole site changed, and Google stops trusting
 * lastmod from a sitemap that does that.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: PROJECTS_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...allProjects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: project.dateModified,
      changeFrequency: "yearly" as const,
      // The flagship write-up ranks with the index; class projects below it.
      priority: project.featured && project.blogHref ? 0.9 : project.featured ? 0.8 : 0.7,
    })),
    {
      url: `${SITE_URL}${BUILD_LOG_HREF}`,
      lastModified: BUILD_LOG_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}${AI_POLICY_HREF}`,
      lastModified: AI_POLICY_UPDATED,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
