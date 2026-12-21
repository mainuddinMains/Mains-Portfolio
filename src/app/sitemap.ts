import type { MetadataRoute } from "next";
import { getConferences, getProjects, getResearch } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!base) return [];
  const [projects, research, conferences] = await Promise.all([
    getProjects(),
    getResearch(),
    getConferences(),
  ]);
  const pages = [
    "",
    "/projects",
    "/research",
    "/experience",
    "/conferences",
    "/activities",
    "/notes",
    "/about",
  ];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}` })),
    ...research.map((r) => ({ url: `${base}/research/${r.slug}` })),
    ...conferences.map((c) => ({ url: `${base}/conferences/${c.slug}` })),
  ];
}
