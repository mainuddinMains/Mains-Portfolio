/**
 * CMS-agnostic domain types.
 *
 * UI components depend only on these types, never on Sanity documents.
 * Any content source (Sanity, Markdown, a database, fixtures) must map its
 * data into these shapes inside a `ContentRepository` implementation.
 */

export interface ImageAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  /** Tiny base64 placeholder for blur-up loading, when available. */
  lqip?: string;
}

export interface GalleryImage extends ImageAsset {
  caption?: string;
}

export interface VideoEmbed {
  /** Original URL entered by the editor. */
  url: string;
  /** Parsed YouTube video id; undefined if the URL could not be parsed. */
  youtubeId?: string;
  title?: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

/** Portable rich text is kept opaque so the UI layer chooses a renderer. */
export type RichText = unknown[];

/** Which kind of role a project is most relevant to (homepage filters). */
export type ProjectFocus = "swe" | "ai" | "rse";

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  /** What the owner personally did. */
  role?: string;
  /** Outcome, ideally with a number. */
  result?: string;
  focus: ProjectFocus[];
  liveDemoUrl?: string;
  codeUrl?: string;
  /** Short silent looping clip (MP4) shown on the card when there is no video. */
  coverAnimationUrl?: string;
  body?: RichText;
  coverImage?: ImageAsset;
  gallery: GalleryImage[];
  videos: VideoEmbed[];
  techStack: string[];
  links: ExternalLink[];
  startDate?: string;
  endDate?: string;
  featured: boolean;
}

export type ResearchStatus = "ongoing" | "completed" | "published" | "under-review";

export interface Research {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body?: RichText;
  /** e.g. "AI/ML", "HPC" */
  areas: string[];
  status: ResearchStatus;
  advisor?: string;
  institution?: string;
  publication?: {
    venue?: string;
    authors?: string;
    year?: number;
    doi?: string;
    url?: string;
  };
  coverImage?: ImageAsset;
  gallery: GalleryImage[];
  videos: VideoEmbed[];
  links: ExternalLink[];
  startDate?: string;
  endDate?: string;
  featured: boolean;
}

export type EmploymentType = "full-time" | "part-time" | "internship" | "research" | "contract";

export interface Experience {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  location?: string;
  employmentType?: EmploymentType;
  startDate: string;
  /** Undefined means current position. */
  endDate?: string;
  summary?: string;
  highlights: string[];
  techStack: string[];
  logo?: ImageAsset;
}

export type ConferenceRole = "attendee" | "presenter" | "poster" | "volunteer" | "speaker";

export interface Conference {
  id: string;
  slug: string;
  name: string;
  role: ConferenceRole;
  location?: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  body?: RichText;
  website?: string;
  coverImage?: ImageAsset;
  gallery: GalleryImage[];
  videos: VideoEmbed[];
}

export interface SkillItem {
  name: string;
  /** One short line on how this skill was used, for recruiters. */
  usedFor?: string;
}

/** A skill category with its skills, e.g. "AI / ML": PyTorch, scikit-learn. */
export interface SkillGroup {
  id: string;
  title: string;
  skills: SkillItem[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  gpa?: string;
  highlights: string[];
  logo?: ImageAsset;
}

export interface Hobby {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
  gallery: GalleryImage[];
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  scholar?: string;
  twitter?: string;
  email?: string;
}

export interface ActionLabels {
  liveDemo: string;
  caseStudy: string;
  code: string;
  watchOnYouTube: string;
  resume: string;
  viewResume: string;
  downloadResume: string;
}

export interface MapPoint {
  lat: number;
  lng: number;
}

export interface SiteSettings {
  name: string;
  headline: string;
  bio?: string;
  /** City-level location only, never a live position. */
  location?: string;
  mapPoint?: MapPoint;
  openToWork?: { enabled: boolean; text: string };
  /** Slug of the project the hero animation links to. */
  heroProjectSlug?: string;
  labels: ActionLabels;
  avatar?: ImageAsset;
  /** Optional wide banner shown above the homepage header. */
  coverImage?: ImageAsset;
  resumeUrl?: string;
  social: SocialLinks;
  seo: {
    title: string;
    description: string;
  };
}

export type ActivityKind = "workshop" | "meetup" | "conference" | "demo" | "community" | "other";

/** Short LinkedIn-style post about something the owner did or will do. */
export interface Activity {
  id: string;
  kind: ActivityKind;
  title: string;
  date: string;
  location?: string;
  post: string;
  link?: string;
  image?: ImageAsset;
}

export interface CommunityRole {
  id: string;
  kind: string;
  role: string;
  organization: string;
  startDate?: string;
  endDate?: string;
  summary?: string;
  impact?: string;
}

/** A short note on industry or research news, published only with the owner's own take. */
export interface TechNote {
  id: string;
  source: string;
  title: string;
  date: string;
  summary: string;
  take: string;
  url?: string;
  aiAssisted: boolean;
}
