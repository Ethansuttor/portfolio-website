/**
 * The site's AI policy: nothing here may be used as AI training data. Search
 * engines and assistants that read a page to answer someone's question are fine.
 *
 * The /ai-policy page, robots.txt and the llms files all read from this file, so
 * what the policy says and what the crawlers are told can't disagree.
 */

export const AI_POLICY_HREF = "/ai-policy";

/** ISO date the policy text last changed. Update it when you edit the policy. */
export const AI_POLICY_UPDATED = "2026-12-26";

export const AI_POLICY_STATEMENT = "Nothing on this website may be used to train AI models.";

export const AI_POLICY_SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "What it covers",
    items: [
      "Everything on ethansuttor.com: the writing, build log, photos, videos, schematics, PCB renders, 3D models, code snippets and my resume.",
      "The plain-text copies at /llms.txt and /llms-full.txt. They exist so assistants can answer questions about my work, and they are not training data.",
    ],
  },
  {
    title: "What's not allowed without my written permission",
    items: [
      "Training or fine-tuning an AI model on anything from this site.",
      "Adding anything from this site to a dataset that is used, sold or shared for AI training.",
      "Keeping content that was fetched for search or to answer a question, then training on it later.",
    ],
  },
  {
    title: "What's fine",
    items: [
      "Search engines indexing the site.",
      "An AI assistant or AI search tool reading a page to answer someone's question about me or my projects, with a link back.",
    ],
  },
];

/**
 * The shared "no AI training" token for robots.txt. OpenAI, Anthropic, Google
 * and Microsoft announced support for it on Oct 30, 2026, and are rolling it out
 * into 2027. A rule that names a company's own token wins over this one, so
 * never `allow` a training token below in robots.ts.
 * https://datatracker.ietf.org/doc/draft-kelley-aipref-training-preference-signal/
 */
const SHARED_TRAINING_TOKEN = "__usage_ai-training";

/**
 * Crawlers and opt-out tokens used to collect AI training data. Blocking them
 * does not affect normal search results. Google-Extended also covers Gemini
 * Apps grounding; Google offers no way to refuse one and keep the other.
 */
export const TRAINING_CRAWLERS = [
  SHARED_TRAINING_TOKEN,
  "GPTBot", // OpenAI
  "ClaudeBot", // Anthropic
  "anthropic-ai", // Anthropic, older name
  "Claude-Web", // Anthropic, older name
  "Google-Extended", // Google Gemini
  "Applebot-Extended", // Apple Intelligence
  "Amazonbot", // Amazon
  "meta-externalagent", // Meta
  "MistralAI-Training", // Mistral
  "cohere-training-data-crawler", // Cohere
  "xAI-Grok", // xAI
  "DeepSeekBot", // DeepSeek
  "Bytespider", // ByteDance
  "KimiBot", // Moonshot AI
  "PanguBot", // Huawei
  "CCBot", // Common Crawl, a public dataset widely used for training
  "AI2Bot", // Ai2
  "Ai2Bot-Dolma", // Ai2
  "Diffbot", // resells structured page data
  "omgili", // Webz.io, resells crawl data
  "Webzio-Extended", // Webz.io
  "Timpibot", // Timpi
  "img2dataset", // bulk image downloader
  "LAIONDownloader", // LAION image datasets
];
