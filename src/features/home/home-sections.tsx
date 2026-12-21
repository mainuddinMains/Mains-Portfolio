import Link from "next/link";
import type {
  Activity,
  CommunityRole,
  Conference,
  Experience,
  Research,
  Skill,
  TechNote,
} from "@/domain/content";
import { groupSkills } from "@/features/about/about-sections";
import { ActivityBadge } from "@/features/activities/activity-badge";
import { activityKindLabel } from "@/features/activities/labels";
import { formatDateRange, formatMonthYear } from "@/lib/utils/date";

const sectionTitle = "text-sm font-semibold tracking-wider text-muted uppercase";
const card = "rounded-2xl border border-border bg-card p-6";
const eyebrow = "text-xs font-semibold tracking-wider text-accent-text uppercase";
const more = "text-[15px] font-medium text-accent-text hover:underline";

export function HomeSection({
  title,
  big,
  children,
}: {
  title: string;
  big?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5 border-b border-border py-12 last:border-b-0">
      <h2 className={big ? "text-3xl font-bold tracking-tight" : sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

export function ExperienceList({ items }: { items: Experience[] }) {
  if (items.length === 0) return null;
  return (
    <HomeSection title="Experience">
      <ul className="flex flex-col gap-5">
        {items.slice(0, 4).map((e) => (
          <li key={e.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1">
              <p className="text-[17px] font-semibold">
                {e.role} · <span className="font-medium text-body">{e.organization}</span>
              </p>
              {e.summary && <p className="text-[15px] leading-relaxed text-body">{e.summary}</p>}
            </div>
            <p className="text-sm text-muted">{formatDateRange(e.startDate, e.endDate)}</p>
          </li>
        ))}
      </ul>
      <Link href="/experience" className={more}>
        Full experience →
      </Link>
    </HomeSection>
  );
}

export function ResearchAndConferences({
  research,
  conferences,
}: {
  research: Research[];
  conferences: Conference[];
}) {
  const r = research[0];
  if (!r && conferences.length === 0) return null;
  return (
    <section className="flex flex-wrap gap-5 border-b border-border py-12">
      {r && (
        <div className={`${card} flex min-w-0 flex-[1_1_360px] flex-col gap-3`}>
          <p className={eyebrow}>Research · {r.status.replace("-", " ")}</p>
          <h2 className="text-2xl font-semibold">{r.title}</h2>
          <p className="text-[15px] leading-relaxed text-body">{r.summary}</p>
          <Link href={`/research/${r.slug}`} className={`${more} mt-auto`}>
            Read more →
          </Link>
        </div>
      )}
      {conferences.length > 0 && (
        <div className={`${card} flex min-w-0 flex-[1_1_360px] flex-col gap-3.5`}>
          <p className={eyebrow}>Recent conferences</p>
          <ul className="flex flex-col">
            {conferences.slice(0, 3).map((c) => (
              <li
                key={c.id}
                className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-border py-3"
              >
                <Link href={`/conferences/${c.slug}`} className="font-medium hover:underline">
                  {c.name}
                  {c.location && `, ${c.location}`}
                </Link>
                <span className="text-sm text-muted capitalize">{c.role}</span>
              </li>
            ))}
          </ul>
          <Link href="/conferences" className={`${more} mt-auto`}>
            All conferences and photos →
          </Link>
        </div>
      )}
    </section>
  );
}

const skillLabel: Record<string, string> = {
  language: "Languages",
  framework: "Frameworks",
  ml: "AI / ML",
  hpc: "HPC",
  cloud: "Cloud & DevOps",
  database: "Databases",
  tool: "Tools",
  other: "Other",
};

export function SkillsCompact({ skills }: { skills: Skill[] }) {
  const groups = groupSkills(skills);
  if (groups.length === 0) return null;
  return (
    <HomeSection title="Skills">
      <dl className="flex flex-col gap-2">
        {groups.map(([category, names]) => (
          <div
            key={category}
            className="flex flex-wrap gap-x-4 text-[15px] leading-relaxed text-body"
          >
            <dt className="min-w-36 font-semibold text-foreground">{skillLabel[category]}</dt>
            <dd>{names.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </HomeSection>
  );
}

export function CommunitySection({ items }: { items: CommunityRole[] }) {
  if (items.length === 0) return null;
  return (
    <HomeSection title="Community involvement" big>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <article key={c.id} className={`${card} flex flex-col gap-2.5`}>
            <p className={eyebrow}>{c.kind}</p>
            <h3 className="text-lg font-semibold">{c.role}</h3>
            <p className="text-sm text-muted">
              {c.organization}
              {(c.startDate || c.endDate) && ` · ${formatDateRange(c.startDate, c.endDate)}`}
            </p>
            {c.summary && <p className="text-[15px] leading-relaxed text-body">{c.summary}</p>}
            {c.impact && (
              <p className="text-sm text-body">
                <span className="font-semibold text-foreground">Impact:</span> {c.impact}
              </p>
            )}
          </article>
        ))}
      </div>
    </HomeSection>
  );
}

export function LatestSection({
  activities,
  notes,
}: {
  activities: Activity[];
  notes: TechNote[];
}) {
  if (activities.length === 0 && notes.length === 0) return null;
  return (
    <HomeSection title="Latest" big>
      <div className="flex flex-wrap gap-5">
        {activities.length > 0 && (
          <div className={`${card} flex min-w-0 flex-[1_1_360px] flex-col gap-3.5`}>
            <p className={eyebrow}>Activities</p>
            {activities.slice(0, 2).map((a) => (
              <div key={a.id} className="flex flex-col gap-1 border-b border-border pb-3">
                <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
                  {activityKindLabel[a.kind]} <ActivityBadge date={a.date} />
                </p>
                <p className="font-semibold">{a.title}</p>
                <p className="text-sm text-muted">
                  {formatMonthYear(a.date)}
                  {a.location && ` · ${a.location}`}
                </p>
              </div>
            ))}
            <Link href="/activities" className={`${more} mt-auto`}>
              See all activities →
            </Link>
          </div>
        )}
        {notes.length > 0 && (
          <div className={`${card} flex min-w-0 flex-[1_1_360px] flex-col gap-3.5`}>
            <p className={eyebrow}>Tech notes</p>
            {notes.slice(0, 2).map((n) => (
              <div key={n.id} className="flex flex-col gap-1 border-b border-border pb-3">
                <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="rounded-md bg-surface px-2 py-0.5 font-mono font-semibold text-accent-text">
                    {n.source}
                  </span>
                  {formatMonthYear(n.date)}
                </p>
                <p className="font-semibold">{n.title}</p>
                <p className="text-sm leading-relaxed text-body">
                  <span className="font-semibold text-foreground">My take:</span> {n.take}
                </p>
              </div>
            ))}
            <Link href="/notes" className={`${more} mt-auto`}>
              See all tech notes →
            </Link>
          </div>
        )}
      </div>
    </HomeSection>
  );
}
