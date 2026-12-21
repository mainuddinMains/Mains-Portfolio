import type {
  ActionLabels,
  Activity,
  ActivityKind,
  CommunityRole,
  Conference,
  ExternalLink,
  GalleryImage,
  Hobby,
  ImageAsset,
  Project,
  ProjectFocus,
  Research,
  SiteSettings,
  SkillGroup,
  SkillItem,
  TechNote,
  VideoEmbed,
} from "@/domain/content";
import { fallbackSiteSettings } from "@/lib/content/fallback-repository";
import { defaultLabels } from "@/lib/content/labels";
import { parseYouTubeId } from "@/lib/utils/youtube";

/**
 * Normalises raw GROQ results into domain types: removes nulls, fills
 * array defaults and parses YouTube ids. Pure functions, unit-tested.
 */

type Nullable<T> = { [K in keyof T]?: T[K] | null };

type RawImage = Nullable<ImageAsset> | null | undefined;
type RawGalleryImage = Nullable<GalleryImage>;
type RawVideo = { url?: string | null; title?: string | null };
type RawLink = { label?: string | null; url?: string | null };

const opt = <T>(value: T | null | undefined): T | undefined => value ?? undefined;

export function mapImage(raw: RawImage): ImageAsset | undefined {
  if (!raw?.url) return undefined;
  return {
    url: raw.url,
    alt: raw.alt ?? "",
    width: opt(raw.width),
    height: opt(raw.height),
    lqip: opt(raw.lqip),
  };
}

export function mapGallery(raw: RawGalleryImage[] | null | undefined): GalleryImage[] {
  return (raw ?? []).flatMap((item) => {
    const image = mapImage(item);
    return image ? [{ ...image, caption: opt(item.caption) }] : [];
  });
}

export function mapVideos(raw: RawVideo[] | null | undefined): VideoEmbed[] {
  return (raw ?? []).flatMap((v) =>
    v.url ? [{ url: v.url, youtubeId: parseYouTubeId(v.url), title: opt(v.title) }] : [],
  );
}

export function mapLinks(raw: RawLink[] | null | undefined): ExternalLink[] {
  return (raw ?? []).flatMap((l) => (l.label && l.url ? [{ label: l.label, url: l.url }] : []));
}

const strings = (raw: (string | null)[] | null | undefined): string[] =>
  (raw ?? []).filter((s): s is string => Boolean(s));

const FOCUS: ProjectFocus[] = ["swe", "ai", "rse"];
const ACTIVITY_KINDS: ActivityKind[] = [
  "workshop",
  "meetup",
  "conference",
  "demo",
  "community",
  "other",
];

/* eslint-disable @typescript-eslint/no-explicit-any -- raw CMS payloads are untyped */

export function mapLabels(raw: any): ActionLabels {
  const out = { ...defaultLabels };
  for (const key of Object.keys(defaultLabels) as (keyof ActionLabels)[]) {
    const value = raw?.[key];
    if (typeof value === "string" && value.trim()) out[key] = value.trim();
  }
  return out;
}

export function mapActivity(raw: any): Activity {
  return {
    id: raw.id,
    kind: ACTIVITY_KINDS.includes(raw.kind) ? raw.kind : "other",
    title: raw.title ?? "",
    date: raw.date ?? "",
    location: opt(raw.location),
    post: raw.post ?? "",
    link: opt(raw.link),
    image: mapImage(raw.image),
  };
}

export function mapCommunityRole(raw: any): CommunityRole {
  return {
    id: raw.id,
    kind: raw.kind ?? "Community",
    role: raw.role ?? "",
    organization: raw.organization ?? "",
    startDate: opt(raw.startDate),
    endDate: opt(raw.endDate),
    summary: opt(raw.summary),
    impact: opt(raw.impact),
  };
}

export function mapSkillGroup(raw: any): SkillGroup {
  const skills: SkillItem[] = (Array.isArray(raw.skills) ? raw.skills : [])
    .filter((s: any) => typeof s?.name === "string" && s.name.trim() !== "")
    .map((s: any) => ({ name: s.name.trim(), usedFor: opt(s.usedFor) }));
  return { id: raw.id, title: raw.title ?? "", skills };
}

export function mapTechNote(raw: any): TechNote {
  return {
    id: raw.id,
    source: raw.source ?? "",
    title: raw.title ?? "",
    date: raw.date ?? "",
    summary: raw.summary ?? "",
    take: raw.take ?? "",
    url: opt(raw.url),
    aiAssisted: raw.aiAssisted !== false,
  };
}

function mapMedia(raw: any) {
  return {
    coverImage: mapImage(raw.coverImage),
    gallery: mapGallery(raw.gallery),
    videos: mapVideos(raw.videos),
  };
}

export function mapProject(raw: any): Project {
  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title ?? "Untitled project",
    summary: raw.summary ?? "",
    role: opt(raw.role),
    result: opt(raw.result),
    focus: strings(raw.focus).filter((f): f is ProjectFocus => FOCUS.includes(f as ProjectFocus)),
    liveDemoUrl: opt(raw.liveDemoUrl),
    codeUrl: opt(raw.codeUrl),
    coverAnimationUrl: opt(raw.coverAnimationUrl),
    body: opt(raw.body),
    techStack: strings(raw.techStack),
    links: mapLinks(raw.links),
    startDate: opt(raw.startDate),
    endDate: opt(raw.endDate),
    featured: Boolean(raw.featured),
    ...mapMedia(raw),
  };
}

export function mapResearch(raw: any): Research {
  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title ?? "Untitled research",
    summary: raw.summary ?? "",
    body: opt(raw.body),
    areas: strings(raw.areas),
    status: raw.status ?? "ongoing",
    advisor: opt(raw.advisor),
    institution: opt(raw.institution),
    publication: raw.publication
      ? {
          venue: opt(raw.publication.venue),
          authors: opt(raw.publication.authors),
          year: opt(raw.publication.year),
          doi: opt(raw.publication.doi),
          url: opt(raw.publication.url),
        }
      : undefined,
    links: mapLinks(raw.links),
    startDate: opt(raw.startDate),
    endDate: opt(raw.endDate),
    featured: Boolean(raw.featured),
    ...mapMedia(raw),
  };
}

export function mapConference(raw: any): Conference {
  return {
    id: raw.id,
    slug: raw.slug,
    name: raw.name ?? "Untitled conference",
    role: raw.role ?? "attendee",
    location: opt(raw.location),
    startDate: raw.startDate ?? "",
    endDate: opt(raw.endDate),
    summary: opt(raw.summary),
    body: opt(raw.body),
    website: opt(raw.website),
    ...mapMedia(raw),
  };
}

export function mapHobby(raw: any): Hobby {
  return {
    id: raw.id,
    name: raw.name ?? "",
    description: opt(raw.description),
    image: mapImage(raw.image),
    gallery: mapGallery(raw.gallery),
  };
}

export function mapSiteSettings(raw: any): SiteSettings {
  if (!raw) return fallbackSiteSettings;
  const social = raw.social ?? {};
  return {
    name: raw.name ?? fallbackSiteSettings.name,
    headline: raw.headline ?? fallbackSiteSettings.headline,
    bio: opt(raw.bio),
    location: opt(raw.location),
    mapPoint:
      typeof raw.mapPoint?.lat === "number" && typeof raw.mapPoint?.lng === "number"
        ? { lat: raw.mapPoint.lat, lng: raw.mapPoint.lng }
        : undefined,
    openToWork: raw.openToWork
      ? {
          enabled: raw.openToWork.enabled !== false,
          text: raw.openToWork.text ?? "",
        }
      : undefined,
    heroProjectSlug: opt(raw.heroProjectSlug),
    labels: mapLabels(raw.labels),
    avatar: mapImage(raw.avatar),
    coverImage: mapImage(raw.coverImage),
    resumeUrl: opt(raw.resumeUrl),
    social: {
      github: opt(social.github),
      linkedin: opt(social.linkedin),
      scholar: opt(social.scholar),
      twitter: opt(social.twitter),
      email: opt(social.email),
    },
    seo: {
      title: raw.seoTitle ?? raw.name ?? fallbackSiteSettings.seo.title,
      description: raw.seoDescription ?? raw.bio ?? fallbackSiteSettings.seo.description,
    },
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Strips nulls from simple flat documents (experience, education). */
export function stripNulls<T>(raw: Record<string, unknown>, arrayKeys: string[] = []): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (value !== null && value !== undefined) out[key] = value;
  }
  for (const key of arrayKeys) out[key] = Array.isArray(out[key]) ? out[key] : [];
  if (raw.logo !== undefined) out.logo = mapImage(raw.logo as RawImage);
  if (out.logo === undefined) delete out.logo;
  return out as T;
}
