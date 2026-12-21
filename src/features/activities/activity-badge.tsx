"use client";

import { useEffect, useState } from "react";
import { activityStatus, todayIso } from "@/lib/utils/activity";

/** Upcoming/Past badge, worked out in the browser so it is always current. */
export function ActivityBadge({ date }: { date: string }) {
  const [status, setStatus] = useState<"upcoming" | "past" | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- needs the visitor's date
    setStatus(activityStatus(date, todayIso()));
  }, [date]);
  if (!status) return null;
  return status === "upcoming" ? (
    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-on-accent">
      Upcoming
    </span>
  ) : (
    <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-body">
      Past
    </span>
  );
}
