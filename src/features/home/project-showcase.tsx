"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ActionLabels, Project, ProjectFocus } from "@/domain/content";
import { CmsImage } from "@/components/media/cms-image";
import { youTubeEmbedUrl } from "@/lib/utils/youtube";

const filters: { key: "all" | ProjectFocus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "swe", label: "SWE" },
  { key: "ai", label: "AI / ML" },
  { key: "rse", label: "Research SW" },
];

const focusLabel: Record<ProjectFocus, string> = {
  swe: "SWE",
  ai: "AI / ML",
  rse: "Research SW",
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Card media: YouTube video (click to play) → looping cover animation → cover image. */
/** A project gets its own page link only when there is a write-up or gallery to show there. */
function hasCaseStudy(project: Project) {
  return Boolean(project.body?.length) || project.gallery.length > 0;
}

/** Where a project's title points: its case study, else its code on GitHub, else the live demo. */
function projectHref(project: Project): { href: string; external: boolean } | undefined {
  if (hasCaseStudy(project)) return { href: `/projects/${project.slug}`, external: false };
  if (project.codeUrl) return { href: project.codeUrl, external: true };
  if (project.liveDemoUrl) return { href: project.liveDemoUrl, external: true };
  return undefined;
}

function CardMedia({ project }: { project: Project }) {
  const video = project.videos.find((v) => v.youtubeId);
  const [playing, setPlaying] = useState(false);
  const clip = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Respect reduced motion: don't autoplay the looping clip.
    if (clip.current && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clip.current.pause();
    }
  }, []);

  const box = "relative aspect-video w-full overflow-hidden rounded-xl bg-surface";

  if (video?.youtubeId) {
    if (playing) {
      return (
        <div className={box}>
          <iframe
            src={`${youTubeEmbedUrl(video.youtubeId)}?autoplay=1`}
            title={video.title || `${project.title} demo`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play ${project.title} demo video`}
        className={`${box} group cursor-pointer`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail, loaded lazily */}
        <img
          src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-accent shadow-lg transition group-hover:scale-105">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="var(--on-accent)"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/65 px-2 py-0.5 text-xs font-semibold text-white">
          Demo
        </span>
      </button>
    );
  }

  // Clicking a cover picture or clip opens the live demo, or the case study if there is none.
  const coverLink = (children: React.ReactNode) =>
    project.liveDemoUrl ? (
      <a
        href={project.liveDemoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${project.title} live demo`}
        className="block"
      >
        {children}
      </a>
    ) : hasCaseStudy(project) ? (
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
        className="block"
      >
        {children}
      </Link>
    ) : project.codeUrl ? (
      <a
        href={project.codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${project.title} code on GitHub`}
        className="block"
      >
        {children}
      </a>
    ) : (
      children
    );

  if (project.coverAnimationUrl) {
    return coverLink(
      <div className={box}>
        <video
          ref={clip}
          src={project.coverAnimationUrl}
          autoPlay
          muted
          loop
          playsInline
          aria-label={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>,
    );
  }

  if (project.coverImage) {
    return coverLink(
      <CmsImage
        image={project.coverImage}
        sizes="(min-width: 768px) 400px, 100vw"
        className="aspect-video w-full rounded-xl object-cover"
      />,
    );
  }

  if (project.liveDemoUrl) {
    // No picture or video uploaded: show an automatic screenshot of the live demo instead.
    // Screenshots come from WordPress's free mShots service and are cached there.
    const shot = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(project.liveDemoUrl)}?w=1280&h=720`;
    return (
      <a
        href={project.liveDemoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${box} block`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- external screenshot, not a Sanity image */}
        <img
          src={shot}
          alt={`Screenshot of the ${project.title} live demo`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span className="absolute top-2.5 left-2.5 rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-on-accent">
          Live
        </span>
      </a>
    );
  }
  return null;
}

function ProjectCard({ project, labels }: { project: Project; labels: ActionLabels }) {
  const video = project.videos.find((v) => v.youtubeId);
  const hasMedia = Boolean(
    video || project.coverAnimationUrl || project.coverImage || project.liveDemoUrl,
  );
  // Links sit under the picture/video on wider screens, otherwise under the details.
  const titleLink = projectHref(project);
  const actions = (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm font-medium">
      {project.liveDemoUrl && (
        <a
          href={project.liveDemoUrl}
          {...ext}
          className="rounded-md bg-accent px-3 py-1.5 font-semibold text-on-accent hover:opacity-90"
        >
          {labels.liveDemo} ↗
        </a>
      )}
      {hasCaseStudy(project) && (
        <Link href={`/projects/${project.slug}`} className="text-accent-text hover:underline">
          {labels.caseStudy}
        </Link>
      )}
      {project.codeUrl && (
        <a href={project.codeUrl} {...ext} className="text-accent-text hover:underline">
          {labels.code}
        </a>
      )}
      {video && (
        <a href={video.url} {...ext} className="text-accent-text hover:underline">
          {labels.watchOnYouTube} ↗
        </a>
      )}
    </div>
  );
  // One project per row: media and links on the left, details on the right (stacked on phones).
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:flex-row md:gap-6 md:p-5">
      {hasMedia && (
        <div className="flex w-full shrink-0 flex-col gap-3 md:w-[34%]">
          <CardMedia project={project} />
          <div className="hidden md:block">{actions}</div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {project.focus.length > 0 && (
          <p className="text-xs font-semibold tracking-wider text-accent-text uppercase">
            {project.focus.map((f) => focusLabel[f]).join(" · ")}
          </p>
        )}
        <h3 className="text-lg font-semibold">
          {titleLink ? (
            titleLink.external ? (
              <a href={titleLink.href} {...ext} className="hover:underline">
                {project.title}
              </a>
            ) : (
              <Link href={titleLink.href} className="hover:underline">
                {project.title}
              </Link>
            )
          ) : (
            project.title
          )}
        </h3>
        {project.summary && <p className="text-sm leading-relaxed text-body">{project.summary}</p>}
        {project.role && (
          <p className="text-[13px] leading-relaxed text-body">
            <span className="font-semibold text-foreground">My part:</span> {project.role}
          </p>
        )}
        {project.result && (
          <p className="text-[13px] leading-relaxed text-body">
            <span className="font-semibold text-foreground">Result:</span> {project.result}
          </p>
        )}
        {project.techStack.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <li
                key={t}
                className="rounded-md bg-surface px-2.5 py-1 font-mono text-xs text-accent-text"
              >
                {t}
              </li>
            ))}
          </ul>
        )}
        {/* On phones the links always come last; on wider screens they sit under the picture. */}
        <div className={hasMedia ? "pt-1 md:hidden" : "pt-1"}>{actions}</div>
      </div>
    </article>
  );
}

export function ProjectShowcase({
  title,
  projects,
  labels,
}: {
  title?: string;
  projects: Project[];
  labels: ActionLabels;
}) {
  const [filter, setFilter] = useState<"all" | ProjectFocus>("all");
  const available = filters.filter(
    (f) => f.key === "all" || projects.some((p) => p.focus.includes(f.key as ProjectFocus)),
  );
  const shown = projects.filter((p) => filter === "all" || p.focus.includes(filter));

  return (
    <div className="flex flex-col gap-5">
      {/* Heading and filter buttons share one line; the buttons wrap below on narrow screens. */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {title && <h2 className="text-2xl font-bold tracking-tight">{title}</h2>}
        {available.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {available.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={filter === f.key}
                className="min-h-9 rounded-full border border-border px-3.5 text-sm font-medium text-body aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5">
        {shown.map((p) => (
          <ProjectCard key={p.id} project={p} labels={labels} />
        ))}
      </div>
    </div>
  );
}
