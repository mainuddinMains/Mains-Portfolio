"use client";

import { useState } from "react";
import type { TechNote } from "@/domain/content";
import { formatMonthYear } from "@/lib/utils/date";

export function NoteList({ items }: { items: TechNote[] }) {
  const sources = Array.from(new Set(items.map((n) => n.source))).filter(Boolean);
  const [filter, setFilter] = useState("all");
  const shown = items.filter((n) => filter === "all" || n.source === filter);

  return (
    <div className="flex flex-col gap-6">
      {sources.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notes by source">
          {["all", ...sources].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              aria-pressed={filter === s}
              className="min-h-9 rounded-full border border-border px-3.5 text-sm font-medium text-body aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      )}
      {shown.length === 0 ? (
        <p className="text-muted">No notes published yet.</p>
      ) : (
        <ul className="flex flex-col gap-3.5">
          {shown.map((n) => (
            <li
              key={n.id}
              className="flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex w-32 flex-col gap-1.5">
                <span className="self-start rounded-md bg-surface px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-text">
                  {n.source}
                </span>
                <span className="text-sm text-muted">{formatMonthYear(n.date)}</span>
              </div>
              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
                <h2 className="text-lg font-semibold">{n.title}</h2>
                <p className="text-[15px] leading-relaxed text-body">{n.summary}</p>
                <p className="border-l-[3px] border-accent pl-3 text-[15px] leading-relaxed">
                  <span className="font-semibold">My take:</span> {n.take}
                </p>
                <p className="flex flex-wrap items-center gap-3.5 text-sm text-muted">
                  {n.url && (
                    <a
                      href={n.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent-text hover:underline"
                    >
                      Read source ↗
                    </a>
                  )}
                  {n.aiAssisted && <span>Summary drafted with AI, reviewed by me</span>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
