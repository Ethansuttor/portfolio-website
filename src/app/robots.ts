import type { MetadataRoute } from "next";
import { TRAINING_CRAWLERS } from "@/lib/aiPolicy";
import { SITE_URL } from "@/lib/site";

/**
 * Search engines and AI search/retrieval crawlers, each named explicitly so a
 * future catch-all rule can't lock them out by accident. They can read the whole
 * site except the contact form's API route.
 *
 * Crawlers that collect AI training data are blocked instead: see the policy and
 * the list in lib/aiPolicy.ts. A crawler must only appear in one of the two.
 */
const SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_CRAWLERS, allow: "/", disallow: "/api/" },
      { userAgent: TRAINING_CRAWLERS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
