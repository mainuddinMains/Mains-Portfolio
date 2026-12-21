import "server-only";
import type { Education, Experience } from "@/domain/content";
import { getSanityClient } from "@/sanity/lib/client";
import {
  mapActivity,
  mapCommunityRole,
  mapConference,
  mapHobby,
  mapProject,
  mapResearch,
  mapSiteSettings,
  mapSkillGroup,
  mapTechNote,
  stripNulls,
} from "@/sanity/lib/mappers";
import * as q from "@/sanity/lib/queries";
import type { ContentRepository } from "./repository";

type Raw = Record<string, unknown>;

async function fetchList(query: string, params: Record<string, unknown> = {}): Promise<Raw[]> {
  return (await getSanityClient().fetch<Raw[] | null>(query, params)) ?? [];
}

export const sanityRepository: ContentRepository = {
  async getSiteSettings() {
    return mapSiteSettings(await getSanityClient().fetch(q.siteSettingsQuery));
  },

  async getProjects({ featuredOnly = false } = {}) {
    return (await fetchList(q.projectsQuery, { featuredOnly })).map(mapProject);
  },
  async getProjectBySlug(slug) {
    const raw = await getSanityClient().fetch(q.projectBySlugQuery, { slug });
    return raw ? mapProject(raw) : null;
  },

  async getResearch({ featuredOnly = false } = {}) {
    return (await fetchList(q.researchQuery, { featuredOnly })).map(mapResearch);
  },
  async getResearchBySlug(slug) {
    const raw = await getSanityClient().fetch(q.researchBySlugQuery, { slug });
    return raw ? mapResearch(raw) : null;
  },

  async getExperience() {
    return (await fetchList(q.experienceQuery)).map((r) =>
      stripNulls<Experience>(r, ["highlights", "techStack"]),
    );
  },

  async getConferences() {
    return (await fetchList(q.conferencesQuery)).map(mapConference);
  },
  async getConferenceBySlug(slug) {
    const raw = await getSanityClient().fetch(q.conferenceBySlugQuery, { slug });
    return raw ? mapConference(raw) : null;
  },

  async getSkillGroups() {
    return (await fetchList(q.skillGroupsQuery)).map(mapSkillGroup);
  },
  async getEducation() {
    return (await fetchList(q.educationQuery)).map((r) => stripNulls<Education>(r, ["highlights"]));
  },
  async getHobbies() {
    return (await fetchList(q.hobbiesQuery)).map(mapHobby);
  },

  async getActivities() {
    return (await fetchList(q.activitiesQuery)).map(mapActivity);
  },
  async getCommunityRoles() {
    return (await fetchList(q.communityRolesQuery)).map(mapCommunityRole);
  },
  async getTechNotes() {
    return (await fetchList(q.techNotesQuery)).map(mapTechNote);
  },
};
