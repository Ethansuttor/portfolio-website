#!/usr/bin/env node
/**
 * Checks the prerendered output of `next build` for the SEO/GEO basics:
 * per-route title/description length, canonical, Open Graph and Twitter tags,
 * exactly one <h1>, alt on every <img>, parseable JSON-LD of the right types,
 * the AI policy (training crawlers blocked, search crawlers allowed), and the
 * robots.txt / sitemap.xml / llms.txt / llms-full.txt files.
 *
 * Usage: npm run build && npm run check:seo
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), ".next/server/app");
const SITE = "https://ethansuttor.com";
const routes = {
  "/": { file: "index.html", types: ["Person", "WebSite", "ProfilePage"] },
  "/projects": { file: "projects.html", types: ["CollectionPage", "ItemList", "BreadcrumbList"] },
  "/blog/drone-flight-controller": { file: "blog/drone-flight-controller.html", types: ["TechArticle", "Blog", "BlogPosting", "BreadcrumbList"] },
  "/ai-policy": { file: "ai-policy.html", types: ["WebPage", "BreadcrumbList"] },
};
for (const slug of [
  "custom-drone-flight-controller",
  "dual-factor-hardware-security",
  "fpga-hierarchical-alu",
  "cmos-vlsi-physical-layout",
  "autonomous-vision-guided-robotics",
  "kicad-hot-loop-analyzer",
  "paul-local-voice-assistant",
  "esp32-obd2-logger",
]) {
  routes[`/projects/${slug}`] = { file: `projects/${slug}.html`, types: ["TechArticle", "BreadcrumbList"] };
}

let failures = 0;
const fail = (route, msg) => {
  failures++;
  console.error(`  ✗ ${route}: ${msg}`);
};
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, attr, name) => {
  const m = html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`));
  return m ? decode(m[1]) : null;
};
const collectTypes = (node, acc) => {
  if (Array.isArray(node)) node.forEach((n) => collectTypes(n, acc));
  else if (node && typeof node === "object") {
    if (node["@type"]) [].concat(node["@type"]).forEach((t) => acc.add(t));
    Object.values(node).forEach((v) => collectTypes(v, acc));
  }
  return acc;
};
/** Plain text the way a non-JS crawler sees it: tags stripped, nothing inserted. */
const textOf = (html) =>
  decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, ""));

for (const [route, { file, types }] of Object.entries(routes)) {
  const path = join(OUT, file);
  if (!existsSync(path)) {
    fail(route, `missing ${file}`);
    continue;
  }
  const html = readFileSync(path, "utf8");
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const desc = meta(html, "name", "description") ?? "";
  console.log(`${route}  (${(html.length / 1024).toFixed(0)} KB)\n  title [${title.length}]: ${title}\n  desc  [${desc.length}]`);

  if (title.length < 50 || title.length > 65) fail(route, `title is ${title.length} chars`);
  if (desc.length < 140 || desc.length > 160) fail(route, `description is ${desc.length} chars`);

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const expected = route === "/" ? SITE : `${SITE}${route}`;
  if (canonical !== expected) fail(route, `canonical ${canonical} != ${expected}`);

  for (const p of ["og:title", "og:description", "og:type", "og:url", "og:image", "og:site_name"]) {
    if (!meta(html, "property", p)) fail(route, `missing ${p}`);
  }
  if (meta(html, "property", "og:title") !== title) fail(route, "og:title differs from <title>");
  if (meta(html, "property", "og:url") !== expected) fail(route, "og:url differs from canonical");
  if (meta(html, "name", "twitter:card") !== "summary_large_image") fail(route, "twitter:card not summary_large_image");
  for (const p of ["twitter:title", "twitter:description", "twitter:image"]) {
    if (!meta(html, "name", p)) fail(route, `missing ${p}`);
  }
  if (/doorlock/.test(meta(html, "property", "og:image") ?? "") && route === "/") fail(route, "home og:image is the door lock");

  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) fail(route, `${h1s} <h1> elements`);
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  levels.forEach((l, i) => i > 0 && l > levels[i - 1] + 1 && fail(route, `heading skips h${levels[i - 1]} → h${l}`));

  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  imgs.filter((t) => !/\balt="[^"]+"/.test(t)).forEach((t) => fail(route, `img without alt: ${t.slice(0, 90)}`));

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail(route, "no JSON-LD");
  const found = new Set();
  for (const [, json] of blocks) {
    try {
      collectTypes(JSON.parse(json), found);
    } catch (e) {
      fail(route, `JSON-LD does not parse: ${e.message}`);
    }
  }
  types.filter((t) => !found.has(t)).forEach((t) => fail(route, `JSON-LD missing @type ${t}`));
  console.log(`  json-ld: ${[...found].join(", ")}`);

  const text = textOf(html);
  for (const bad of ["EthanSuttor", "MCUSTM32F405", "POWERTPS5450", "IMUBosch", "Power TreeTPS5450", "IMU & BaroBosch", "MCUSTM32F405RGT6"]) {
    if (text.includes(bad)) fail(route, `text extraction glues "${bad}"`);
  }
}

const body = (name) => {
  const p = join(OUT, `${name}.body`);
  return existsSync(p) ? readFileSync(p, "utf8") : null;
};
console.log("\nstatic files");
const robots = body("robots.txt");
if (!robots) fail("robots.txt", "missing");
else {
  // The group of rules that names a crawler, as lines. Each must be in exactly one.
  const groups = robots.split(/\n\s*\n/).map((g) => g.split("\n"));
  const rulesFor = (bot) => {
    const matches = groups.filter((g) => g.includes(`User-Agent: ${bot}`));
    if (matches.length !== 1) fail("robots.txt", `${bot} is in ${matches.length} groups, expected 1`);
    return matches[0] ?? [];
  };
  for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "PerplexityBot", "*"]) {
    const rules = rulesFor(bot);
    if (!rules.includes("Allow: /") || rules.includes("Disallow: /")) fail("robots.txt", `${bot} should be allowed`);
  }
  // Promised by /ai-policy: no AI training.
  for (const bot of ["__usage_ai-training", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "meta-externalagent", "CCBot"]) {
    const rules = rulesFor(bot);
    if (!rules.includes("Disallow: /") || rules.includes("Allow: /")) fail("robots.txt", `${bot} should be blocked`);
  }
  if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("robots.txt", "no Sitemap line");
  console.log("  robots.txt ok");
}
const sitemap = body("sitemap.xml");
if (!sitemap) fail("sitemap.xml", "missing");
else {
  const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  for (const route of Object.keys(routes)) {
    const loc = route === "/" ? SITE : `${SITE}${route}`;
    const entry = urls.find((u) => u.includes(`<loc>${loc}</loc>`));
    if (!entry) fail("sitemap.xml", `missing ${loc}`);
    else if (!/<lastmod>\d{4}-\d{2}-\d{2}/.test(entry)) fail("sitemap.xml", `no lastmod for ${loc}`);
  }
  if (urls.length !== Object.keys(routes).length) fail("sitemap.xml", `${urls.length} urls, expected ${Object.keys(routes).length}`);
  console.log(`  sitemap.xml ok (${urls.length} urls)`);
}
for (const name of ["llms.txt", "llms-full.txt"]) {
  const txt = body(name);
  if (!txt) {
    fail(name, "missing (not prerendered)");
    continue;
  }
  if (!txt.startsWith("# ")) fail(name, "does not start with an H1");
  for (const route of Object.keys(routes).filter((r) => r !== "/")) {
    if (!txt.includes(`${SITE}${route}`)) fail(name, `no link to ${route}`);
  }
  console.log(`  ${name} ok (${(txt.length / 1024).toFixed(1)} KB)`);
}

console.log(failures ? `\n${failures} problem(s)` : "\nAll SEO checks passed");
process.exit(failures ? 1 : 0);
