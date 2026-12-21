"use client";

import { useEffect, useState } from "react";
import type { Activity } from "@/domain/content";
import { CmsImage } from "@/components/media/cms-image";
import { activityStatus, todayIso } from "@/lib/utils/activity";
import { formatMonthYear } from "@/lib/utils/date";
import { ActivityBadge } from "./activity-badge";
import { activityKindLabel } from "./labels";

type Filter = "all" | "upcoming" | "past";

export function ActivityList({ items }: { items: Activity[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- needs the visitor's date
    setToday(todayIso());
  }, []);

  const shown = items.filter(
    (a) => filter === "all" || !today || activityStatus(a.date, today) === filter,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter activities">
        {(["all", "upcoming", "past"] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className="min-h-9 rounded-full border border-border px-3.5 text-sm font-medium text-body capitalize aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {f}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="text-muted">Nothing here yet.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => (
            <article
              key={a.id}
              className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-accent-text uppercase">
                  {activityKindLabel[a.kind]}
                </span>
                <ActivityBadge date={a.date} />
              </div>
              <h2 className="text-lg font-semibold">{a.title}</h2>
              <p className="text-sm text-muted">
                {formatMonthYear(a.date)}
                {a.location && ` · ${a.location}`}
              </p>
              <p className="text-[15px] leading-relaxed whitespace-pre-line text-body">{a.post}</p>
              {a.image && (
                <CmsImage
                  image={a.image}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-video w-full rounded-xl object-cover"
                />
              )}
              {a.link && (
                <a
                  href={a.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto text-sm font-medium text-accent-text hover:underline"
                >
                  Read post →
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
