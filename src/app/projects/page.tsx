import type { Metadata } from "next";
import { allProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/CaseStudies";
import { ProjectScrollHandler } from "@/components/ProjectScrollHandler";
import { SubpageFooter, SubpageNav } from "@/components/SubpageNav";
import { JsonLd } from "@/components/JsonLd";
import { PROJECTS_DESCRIPTION, PROJECTS_TITLE, pageMetadata, projectsJsonLd } from "@/lib/seo";
import { BUILD_LOG_HREF } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <JsonLd data={projectsJsonLd()} />
      <ProjectScrollHandler />

      <SubpageNav backHref="/#projects" backLabel="Home" label="All projects" />

      <header className="mask-texture px-5 sm:px-8 lg:px-16 pt-20 pb-16 border-b border-outline-variant">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="display text-on-surface text-[min(11vw,4.5rem)] sm:text-[clamp(2.4rem,6vw,4.5rem)] mb-4">All projects</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl">
            Every electrical engineering project in one place: PCB design, embedded systems, FPGA and CMOS VLSI. Each
            card links to its own write-up if you want to share one. The flight controller also has a{" "}
            <Link href={BUILD_LOG_HREF} className="text-primary underline-offset-4 hover:underline">
              dated build log
            </Link>
            .
          </p>
        </div>
      </header>

      {/* Project index. Each card keeps id={slug} so old /projects#slug links still land. */}
      <div className="px-5 sm:px-8 lg:px-16 py-12">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-6">
          {allProjects.map((project) => (
            <ProjectCard key={project.slug} id={project.slug} project={project} headingLevel="h2" />
          ))}
        </div>
      </div>

      <SubpageFooter backHref="/#projects" backLabel="Back to home" />
    </main>
  );
}
