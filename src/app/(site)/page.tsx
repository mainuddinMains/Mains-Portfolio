import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Hero } from "@/features/home/hero";
import {
  CommunitySection,
  ExperienceList,
  HomeSection,
  LatestSection,
  ResearchAndConferences,
  SkillsCompact,
} from "@/features/home/home-sections";
import { ProjectShowcase } from "@/features/home/project-showcase";
import {
  getActivities,
  getCommunityRoles,
  getConferences,
  getEducation,
  getExperience,
  getProjects,
  getResearch,
  getSiteSettings,
  getSkillGroups,
  getTechNotes,
} from "@/lib/content";

export default async function HomePage() {
  const [
    settings,
    featured,
    allProjects,
    research,
    experience,
    conferences,
    skills,
    education,
    community,
    activities,
    notes,
  ] = await Promise.all([
    getSiteSettings(),
    getProjects(true),
    getProjects(),
    getResearch(),
    getExperience(),
    getConferences(),
    getSkillGroups(),
    getEducation(),
    getCommunityRoles(),
    getActivities(),
    getTechNotes(),
  ]);
  const projects = featured.length > 0 ? featured : allProjects.slice(0, 6);
  const featuredResearch = research.filter((r) => r.featured);
  const researchItems = featuredResearch.length > 0 ? featuredResearch : research;

  return (
    <Container>
      <Hero settings={settings} education={education[0]} />
      {projects.length > 0 && (
        <HomeSection first>
          <ProjectShowcase title="Featured projects" projects={projects} labels={settings.labels} />
          <Link
            href="/projects"
            className="text-[15px] font-medium text-accent-text hover:underline"
          >
            All projects →
          </Link>
        </HomeSection>
      )}
      <ExperienceList items={experience} />
      <ResearchAndConferences research={researchItems} conferences={conferences} />
      <SkillsCompact groups={skills} />
      <CommunitySection items={community} />
      <LatestSection activities={activities} notes={notes} />
    </Container>
  );
}
