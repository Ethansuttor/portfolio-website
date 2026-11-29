import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects, getProjectBySlug } from "@/lib/projects";
import { ProjectArticle } from "@/components/ProjectArticle";
import { SubpageFooter, SubpageNav } from "@/components/SubpageNav";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, projectJsonLd } from "@/lib/seo";
import { BUILD_LOG_HREF } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/projects/${slug}`,
    type: "article",
    publishedTime: project.datePublished,
    modifiedTime: project.dateModified,
    keywords: [...project.techStack.map((c) => c.label), ...project.keywords],
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-background text-on-background">
      <JsonLd data={projectJsonLd(project)} />

      <SubpageNav backHref="/projects" backLabel="All projects" label={project.title} />

      <article className="px-8 md:px-24 py-16 max-w-7xl mx-auto">
        <ProjectArticle project={project} headingLevel="h1" />
      </article>

      {/* Cross-links, so every write-up is one hop from every other one. */}
      <nav aria-labelledby="more-projects" className="px-8 md:px-24 pb-16 max-w-7xl mx-auto">
        <h2 id="more-projects" className="font-semibold text-on-surface text-lg mb-4">
          More projects
        </h2>
        <ul className="border-t border-outline-variant">
          {allProjects
            .filter((p) => p.slug !== project.slug)
            .map((p) => (
              <li key={p.slug} className="border-b border-outline-variant">
                <Link
                  href={`/projects/${p.slug}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 text-on-surface hover:text-primary"
                >
                  <span className="font-semibold">{p.title}</span>{" "}
                  <span className="text-sm text-on-surface-variant">{p.tag}</span>
                </Link>
              </li>
            ))}
        </ul>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/projects" className="text-primary underline-offset-4 hover:underline">
            All projects
          </Link>
          <Link href={BUILD_LOG_HREF} className="text-primary underline-offset-4 hover:underline">
            Flight controller build log
          </Link>
          <Link href="/" className="text-primary underline-offset-4 hover:underline">
            Ethan Suttor, home
          </Link>
        </p>
      </nav>

      <SubpageFooter backHref="/projects" backLabel="Back to all projects" />
    </main>
  );
}
