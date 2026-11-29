import { allProjects, getProjectBySlug } from "@/lib/projects";
import { articleCard, publicImage } from "@/lib/og";

/**
 * Per-project social card, so sharing a project link previews that project
 * rather than the generic site title: its title and main parts on the left,
 * its cover photo on the right. See the home card for Satori's CSS limits.
 */

export const alt = "Electrical engineering project by Ethan Suttor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Prerender a card for each project alongside the pages themselves. */
export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? "Ethan Suttor";
  // Four chips is what fits in the left column without a third row.
  const chips = project?.techStack.slice(0, 4) ?? [];
  const cover = project?.images[0];
  const photo = cover ? await publicImage(cover.poster ?? cover.src) : null;

  return articleCard({ tag: project?.tag ?? "Project", title, chips, photo });
}
