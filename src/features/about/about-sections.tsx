import type { Education, Hobby, SkillGroup } from "@/domain/content";
import { CmsImage } from "@/components/media/cms-image";
import { PhotoGallery } from "@/components/media/photo-gallery";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateRange } from "@/lib/utils/date";

/** Skill categories, each skill with a short "how I used it" note. */
export function SkillGroupList({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {groups.map((g) => (
        <div key={g.id} className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold tracking-wider text-accent-text uppercase">
            {g.title}
          </h3>
          <ul className="flex flex-col gap-2 text-[15px] leading-relaxed">
            {g.skills.map((s) => (
              <li key={s.name}>
                <span className="font-semibold text-foreground">{s.name}</span>
                {s.usedFor && <span className="text-body"> · {s.usedFor}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Skills</h2>
      {groups.length === 0 ? (
        <EmptyState message="No skills published yet." />
      ) : (
        <SkillGroupList groups={groups} />
      )}
    </section>
  );
}

export function EducationSection({ items }: { items: Education[] }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Education</h2>
      {items.length === 0 ? (
        <EmptyState message="No education published yet." />
      ) : (
        <ul className="space-y-6">
          {items.map((e) => (
            <li key={e.id}>
              <h3 className="font-semibold">
                {e.degree}
                {e.field && ` in ${e.field}`}
              </h3>
              <p className="text-muted">
                {e.institution} · {formatDateRange(e.startDate, e.endDate)}
                {e.gpa && ` · GPA ${e.gpa}`}
              </p>
              {e.highlights.length > 0 && (
                <ul className="mt-2 list-disc pl-5 text-sm">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function HobbiesSection({ items }: { items: Hobby[] }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Hobbies</h2>
      {items.length === 0 ? (
        <EmptyState message="No hobbies published yet." />
      ) : (
        <ul className="space-y-8">
          {items.map((h) => (
            <li key={h.id} className="space-y-3">
              <div className="flex items-center gap-4">
                {h.image && (
                  <CmsImage
                    image={h.image}
                    sizes="128px"
                    className="size-32 rounded-lg object-cover"
                  />
                )}
                <div>
                  <h3 className="font-semibold">{h.name}</h3>
                  {h.description && <p className="text-sm text-muted">{h.description}</p>}
                </div>
              </div>
              <PhotoGallery images={h.gallery} title={`${h.name} photos`} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
