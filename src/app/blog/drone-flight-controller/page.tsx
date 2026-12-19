import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildLog, buildStatus, processLessons, type LogBlock, type LogMedia } from "@/lib/buildLog";
import { getProjectBySlug } from "@/lib/projects";
import { BUILD_LOG_HREF } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import {
  BUILD_LOG_DESCRIPTION,
  BUILD_LOG_MODIFIED,
  BUILD_LOG_PUBLISHED,
  BUILD_LOG_TITLE,
  BUILD_LOG_TOPICS,
  buildLogJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { SubpageFooter, SubpageNav } from "@/components/SubpageNav";
import { GitHubIcon } from "@/components/icons";

const PROJECT_SLUG = "custom-drone-flight-controller";
export const metadata: Metadata = pageMetadata({
  title: BUILD_LOG_TITLE,
  description: BUILD_LOG_DESCRIPTION,
  path: BUILD_LOG_HREF,
  type: "article",
  publishedTime: BUILD_LOG_PUBLISHED,
  modifiedTime: BUILD_LOG_MODIFIED,
  keywords: ["Flight controller build log", "PCB bring-up", ...BUILD_LOG_TOPICS],
});

function Block({ block }: { block: LogBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="wrap-break-word text-on-surface/85 text-sm md:text-base leading-relaxed">{block.text}</p>
      );

    case "list":
      return (
        <ul className="flex flex-col gap-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 wrap-break-word text-on-surface/85 text-sm md:text-base leading-relaxed">
              <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "code":
      return (
        <figure className="rounded-md overflow-hidden border border-outline-variant bg-background">
          {block.caption && (
            <figcaption className="px-4 py-2 border-b border-outline-variant/20 silk text-on-surface-variant break-all">
              {block.caption}
            </figcaption>
          )}
          <pre className="overflow-x-auto px-4 py-3 text-[0.72rem] md:text-xs leading-relaxed text-on-surface/80">
            <code>{block.code}</code>
          </pre>
        </figure>
      );

    case "callout":
      return (
        <aside className="p-5 rounded-md bg-primary/[0.07] border border-primary/30">
          <span className="block silk text-primary mb-2">
            {block.label}
          </span>
          <p className="text-on-surface/90 text-sm md:text-base leading-relaxed">{block.text}</p>
        </aside>
      );
  }
}

function Media({ media }: { media: LogMedia }) {
  return (
    <figure className={`flex flex-col gap-2 ${media.aspect === "portrait" ? "w-full max-w-sm" : ""}`}>
      <div className={`relative w-full ${media.aspect === "portrait" ? "aspect-[3/4] max-h-[70vh] max-w-[52.5vh]" : "aspect-[4/3]"} rounded-md border border-outline-variant bg-background overflow-hidden`}>
        {media.kind === "video" ? (
          <video
            src={media.src}
            poster={media.poster}
            aria-label={media.alt}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            className="absolute inset-0 w-full h-full object-contain p-2"
          />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes={media.aspect === "portrait" ? "(max-width: 432px) calc(100vw - 48px), 384px" : "(max-width: 1024px) 100vw, 640px"}
            className="object-contain p-2"
          />
        )}
      </div>
      <figcaption className="text-xs text-on-surface-variant leading-relaxed">{media.caption}</figcaption>
    </figure>
  );
}

export default function DroneBuildLogPage() {
  const project = getProjectBySlug(PROJECT_SLUG);
  const latest = buildLog[0];

  return (
    <main className="min-h-screen bg-background text-on-background">
      <JsonLd data={buildLogJsonLd(PROJECT_SLUG)} />

      <SubpageNav backHref={`/projects/${PROJECT_SLUG}`} backLabel="The project" label="Build log" />

      <div className="px-6 md:px-24 py-14 max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-14">
          <p className="text-on-surface-variant mb-5">Build log for my flight controller</p>
          <h1 className="display display-title wrap-break-word text-on-surface text-[min(9vw,3.6rem)] sm:text-[clamp(2rem,4.6vw,3.6rem)] mb-8">
            Designing a flight controller, and everything that went wrong on the way
          </h1>
          <div className="flex flex-col gap-4 max-w-3xl">
            <p className="text-on-surface/85 text-base md:text-lg leading-relaxed">
              An STM32F405 flight controller for a 4S freestyle quad, running Betaflight on a custom target I
              created. I started it to find out whether I could take an embedded system from a blank
              schematic to something that actually flies.
            </p>
            <p className="text-on-surface/70 text-sm md:text-base leading-relaxed">
              I&apos;ve been keeping this log since May. So far that&apos;s included a gyro that went out of
              stock mid-design, a flash chip an eighth the size I meant to order, a DMA collision that looked
              like a hardware fault for a full day, and on v2, a camera out of an old Hubsan drone that I had
              to reverse engineer to get recording.
            </p>
          </div>

          {/* Lessons */}
          <aside aria-labelledby="process-lessons" className="mt-10 max-w-3xl p-5 rounded-md bg-primary/[0.07] border border-primary/30">
            <h2 id="process-lessons" className="block silk text-primary mb-3">
              Mistakes that changed my process
            </h2>
            <ol className="flex flex-col gap-2 list-decimal pl-5 text-on-surface/90 text-sm md:text-base leading-relaxed">
              {processLessons.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ol>
          </aside>

          {/* Status band */}
          <dl className="mt-10 max-w-3xl grid grid-cols-1 sm:grid-cols-3 rounded-md border border-outline-variant bg-surface-container-low divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
            <div className="px-5 py-4">
              <dt className="block silk text-on-surface-variant mb-1.5">
                Last update<span className="sr-only">:</span>
              </dt>{" "}
              <dd className="text-sm font-semibold text-on-surface">
                <time dateTime={latest.date}>{latest.dateLabel}</time>
              </dd>
            </div>{" "}
            <div className="px-5 py-4">
              <dt className="block silk text-on-surface-variant mb-1.5">
                Status<span className="sr-only">:</span>
              </dt>{" "}
              <dd className="text-sm font-semibold text-on-surface">{buildStatus}</dd>
            </div>{" "}
            <div className="px-5 py-4">
              <dt className="block silk text-on-surface-variant mb-1.5">
                Entries<span className="sr-only">:</span>
              </dt>{" "}
              <dd className="text-sm font-semibold text-on-surface">{buildLog.length}</dd>
            </div>
          </dl>

          {/* Jump list */}
          <nav aria-label="Log entries" className="mt-8">
            <span className="block silk text-on-surface-variant mb-3">
              Jump to
            </span>
            <ol className="flex flex-col">
              {buildLog.map((entry) => (
                <li key={entry.slug}>
                  <a
                    href={`#${entry.slug}`}
                    className="group inline-flex flex-wrap items-baseline gap-x-3 py-1 text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
                  >
                    <time dateTime={entry.date} className="font-mono text-[0.7rem] text-on-surface-variant tabular-nums">
                      {entry.date}
                    </time>{" "}
                    <span className="group-hover:underline underline-offset-4">{entry.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {/* Entries */}
        <div className="flex flex-col">
          {buildLog.map((entry) => (
            <article
              key={entry.slug}
              id={entry.slug}
              aria-labelledby={`${entry.slug}-title`}
              className="scroll-mt-20 py-10 border-t border-outline-variant/20"
            >
              <header>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <time
                    dateTime={entry.date}
                    className="font-mono text-[0.7rem] tracking-wide text-on-surface-variant tabular-nums"
                  >
                    {entry.dateLabel}
                  </time>{" "}
                  <span className="silk rounded-sm border border-primary/40 px-2 py-0.5 text-primary">
                    <span className="sr-only">Phase: </span>
                    {entry.phase}
                  </span>
                </div>

                <h2
                  id={`${entry.slug}-title`}
                  className="display-title font-semibold text-on-surface text-lg md:text-xl leading-tight mb-4"
                >
                  <a href={`#${entry.slug}`} className="hover:text-primary underline-offset-4 hover:underline">
                    {entry.title}
                  </a>
                </h2>
                <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6 max-w-3xl">
                  {entry.standfirst}
                </p>
              </header>

              <div
                className={
                  entry.media && entry.media.aspect !== "portrait"
                    ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                    : "max-w-3xl flex flex-col gap-8"
                }
              >
                {entry.media && (
                  <div className={entry.media.aspect === "portrait" ? "w-full" : "lg:col-span-5 lg:sticky lg:top-24"}>
                    <Media media={entry.media} />
                  </div>
                )}
                <div className={`flex flex-col gap-5 ${entry.media && entry.media.aspect !== "portrait" ? "lg:col-span-7" : ""}`}>
                  {entry.blocks.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer CTAs */}
        <div className="mt-14 pt-10 border-t border-outline-variant/20 flex flex-wrap gap-3">
          <Link
            href={`/projects/${PROJECT_SLUG}`}
            className="btn-ghost px-5 py-3 text-sm"
          >
            The full project write-up
          </Link>
          <Link href="/projects" className="btn-ghost px-5 py-3 text-sm">
            All projects
          </Link>
          {project?.githubHref && (
            <a
              href={project.githubHref}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost px-5 py-3 text-sm"
            >
              <GitHubIcon />
              Repo
            </a>
          )}
        </div>
      </div>

      <SubpageFooter backHref="/projects" backLabel="All projects" />
    </main>
  );
}
