import type { Metadata } from "next";
import { allProjects, type Project } from "@/lib/projects";
import { AI_POLICY_HREF, AI_POLICY_UPDATED } from "@/lib/aiPolicy";
import { buildLog } from "@/lib/buildLog";
import {
  BUILD_LOG_HREF,
  EMAIL,
  JOB_TITLE,
  KNOWS_ABOUT,
  PERSON_NAME,
  SAME_AS,
  SCHOOL_NAME,
  SCHOOL_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

/** Absolute URL for a site path. The home page is the bare origin, which is
 *  what Next emits for its canonical, so the two always match. */
export const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/**
 * Title, description, canonical, Open Graph and Twitter tags for one route.
 *
 * og:image and twitter:image are left out on purpose: they come from the
 * opengraph-image.tsx file in each route's segment, and setting `images` here
 * would override those cards.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
}): Metadata {
  return {
    // absolute: never let a parent template rewrite a title tuned to length.
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: abs(path),
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_US",
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [SITE_URL] } : {}),
      ...(type === "profile" ? { firstName: "Ethan", lastName: "Suttor" } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// ---------------------------------------------------------------------------
// Copy for the fixed routes. Lengths are checked by scripts/check-seo.mjs.
// ---------------------------------------------------------------------------

export const HOME_TITLE = "Ethan Suttor | Electrical Engineering Portfolio: PCB & Embedded";
export const HOME_DESCRIPTION =
  "Electrical engineering portfolio of Ethan Suttor: PCB design in KiCad, STM32 embedded systems, a custom Betaflight flight controller, FPGA/VHDL and CMOS VLSI.";

export const PROJECTS_TITLE = "PCB Design, Embedded Systems & FPGA Projects | Ethan Suttor";
export const PROJECTS_DESCRIPTION =
  "Electrical engineering projects: an STM32F405 flight controller PCB, an ATmega328PB door lock, a VHDL counter on an Artix-7 FPGA, CMOS VLSI layout and a robot.";

export const BUILD_LOG_TITLE = "STM32F405 Flight Controller PCB Build Log | Ethan Suttor";
export const BUILD_LOG_DESCRIPTION =
  "Build log of a custom STM32F405 flight controller: TPS5450 power, BMI270 IMU, Betaflight targets, DMA debugging, v2 bring-up and a reverse-engineered camera.";

export const AI_POLICY_TITLE = "AI Policy: No Training on This Site's Content | Ethan Suttor";
export const AI_POLICY_DESCRIPTION =
  "Nothing on ethansuttor.com may be used to train AI models. Search engines and AI assistants can still read and link to pages to answer someone's question.";

// ---------------------------------------------------------------------------
// JSON-LD. Every node about Ethan points at one Person @id, so search engines
// and LLMs resolve the whole site to a single entity.
// ---------------------------------------------------------------------------

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const personRef = { "@id": PERSON_ID };

/** Serialises for an inline <script>, escaping `<` so no string in the data
 *  can close the tag early. */
export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    givenName: "Ethan",
    familyName: "Suttor",
    url: SITE_URL,
    image: abs("/assets/hero-photo.jpg"),
    email: `mailto:${EMAIL}`,
    jobTitle: JOB_TITLE,
    description:
      "Senior electrical engineering student at the University of Louisville's J.B. Speed School of Engineering, focused on PCB design, embedded firmware, FPGA design and CMOS VLSI.",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SCHOOL_NAME,
      url: SCHOOL_URL,
      parentOrganization: { "@type": "CollegeOrUniversity", name: "University of Louisville", url: "https://louisville.edu" },
    },
    worksFor: { "@type": "Organization", name: "Gaylor Electric" },
    knowsAbout: KNOWS_ABOUT,
    sameAs: SAME_AS,
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    inLanguage: "en-US",
    author: personRef,
    publisher: personRef,
    usageInfo: abs(AI_POLICY_HREF),
  };
}

type Crumb = { name: string; path: string };

function breadcrumbNode(path: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

/** Raster images only; clips contribute their poster frame. */
function projectImages(project: Project) {
  return project.images
    .map((img) => (img.video ? img.poster : img.src))
    .filter((src): src is string => Boolean(src))
    .map(abs);
}

const newest = (dates: string[]) => [...dates].sort().at(-1)!;

/** Latest real content date across the site, for the home page and sitemap. */
export const SITE_LAST_MODIFIED = newest([
  ...allProjects.map((p) => p.dateModified),
  ...buildLog.map((e) => e.date),
]);
export const PROJECTS_LAST_MODIFIED = newest(allProjects.map((p) => p.dateModified));
export const BUILD_LOG_PUBLISHED = [...buildLog.map((e) => e.date)].sort()[0];
export const BUILD_LOG_MODIFIED = newest(buildLog.map((e) => e.date));

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      websiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: personRef,
        about: personRef,
        dateModified: SITE_LAST_MODIFIED,
        primaryImageOfPage: abs("/assets/hero-board.jpg"),
        inLanguage: "en-US",
        hasPart: [
          { "@type": "CollectionPage", name: "Projects", url: abs("/projects") },
          { "@type": "Blog", name: "Flight Controller Build Log", url: abs(BUILD_LOG_HREF) },
        ],
      },
    ],
  };
}

export function projectsJsonLd() {
  const url = abs("/projects");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: PROJECTS_TITLE,
        description: PROJECTS_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        author: personRef,
        about: personRef,
        dateModified: PROJECTS_LAST_MODIFIED,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: allProjects.length,
          itemListOrder: "https://schema.org/ItemListUnordered",
          itemListElement: allProjects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: abs(`/projects/${p.slug}`),
            name: p.title,
            description: p.seoDescription,
          })),
        },
      },
      breadcrumbNode("/projects", [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
      { "@type": "Person", "@id": PERSON_ID, name: PERSON_NAME, url: SITE_URL },
    ],
  };
}

export function aiPolicyJsonLd() {
  const url = abs(AI_POLICY_HREF);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: AI_POLICY_TITLE,
        description: AI_POLICY_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        author: personRef,
        dateModified: AI_POLICY_UPDATED,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      breadcrumbNode(AI_POLICY_HREF, [
        { name: "Home", path: "/" },
        { name: "AI policy", path: AI_POLICY_HREF },
      ]),
      { "@type": "Person", "@id": PERSON_ID, name: PERSON_NAME, url: SITE_URL },
    ],
  };
}

export function projectJsonLd(project: Project) {
  const path = `/projects/${project.slug}`;
  const url = abs(path);
  const keywords = [...project.techStack.map((c) => c.label), ...project.keywords];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: project.title,
        name: project.seoTitle,
        description: project.seoDescription,
        abstract: project.summary,
        author: personRef,
        publisher: personRef,
        datePublished: project.datePublished,
        dateModified: project.dateModified,
        image: [abs(`${path}/opengraph-image`), ...projectImages(project)],
        keywords: keywords.join(", "),
        about: keywords.slice(0, 6).map((name) => ({ "@type": "Thing", name })),
        genre: project.tag,
        inLanguage: "en-US",
        isPartOf: { "@type": "CollectionPage", "@id": `${abs("/projects")}#page`, url: abs("/projects") },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(project.githubHref
          ? {
              mentions: {
                "@type": "SoftwareSourceCode",
                name: `${project.title} source`,
                codeRepository: project.githubHref,
              },
            }
          : {}),
        ...(project.blogHref
          ? { relatedLink: abs(project.blogHref) }
          : {}),
      },
      breadcrumbNode(path, [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.title, path },
      ]),
      { "@type": "Person", "@id": PERSON_ID, name: PERSON_NAME, url: SITE_URL, sameAs: SAME_AS },
    ],
  };
}

/** Topics the build log covers, for the schema's `about` and `keywords`. */
export const BUILD_LOG_TOPICS = [
  "STM32F405RGT6",
  "TPS5450 buck converter",
  "Bosch BMI270 IMU",
  "Betaflight custom target ETHANF405",
  "Betaflight custom target IRISF405",
  "DMA stream debugging",
  "GD25Q16E flash driver patch",
  "Winbond W25Q128JV blackbox flash",
  "KiCad 4-layer PCB",
  "Hotplate reflow",
  "Blackbox flight log analysis",
  "Hubsan H501A camera UART protocol",
];

export function buildLogJsonLd(projectSlug: string) {
  const url = abs(BUILD_LOG_HREF);
  const projectPath = `/projects/${projectSlug}`;
  const project = allProjects.find((p) => p.slug === projectSlug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: "Designing a flight controller, and everything that went wrong on the way",
        name: BUILD_LOG_TITLE,
        description: BUILD_LOG_DESCRIPTION,
        author: personRef,
        publisher: personRef,
        datePublished: BUILD_LOG_PUBLISHED,
        dateModified: BUILD_LOG_MODIFIED,
        image: [abs(`${BUILD_LOG_HREF}/opengraph-image`), abs("/assets/drone-pcb-assembled.jpeg"), abs("/assets/iris-v2-render.png")],
        keywords: BUILD_LOG_TOPICS.join(", "),
        about: BUILD_LOG_TOPICS.map((name) => ({ "@type": "Thing", name })),
        inLanguage: "en-US",
        isPartOf: { "@id": `${url}#blog` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(project?.githubHref ? { mentions: { "@type": "SoftwareSourceCode", codeRepository: project.githubHref } } : {}),
        relatedLink: abs(projectPath),
      },
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: "Flight Controller Build Log",
        description: BUILD_LOG_DESCRIPTION,
        author: personRef,
        publisher: personRef,
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: "en-US",
        blogPost: buildLog.map((entry) => ({
          "@type": "BlogPosting",
          "@id": `${url}#${entry.slug}`,
          url: `${url}#${entry.slug}`,
          headline: entry.title,
          description: entry.standfirst,
          articleSection: entry.phase,
          datePublished: entry.date,
          dateModified: entry.date,
          author: personRef,
          ...(entry.media ? { image: abs(entry.media.kind === "video" ? entry.media.poster ?? entry.media.src : entry.media.src) } : {}),
        })),
      },
      breadcrumbNode(BUILD_LOG_HREF, [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project?.title ?? "Flight controller", path: projectPath },
        { name: "Build log", path: BUILD_LOG_HREF },
      ]),
      { "@type": "Person", "@id": PERSON_ID, name: PERSON_NAME, url: SITE_URL, sameAs: SAME_AS },
    ],
  };
}
