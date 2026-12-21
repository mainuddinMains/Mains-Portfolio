/** "upcoming" if the activity date is today or later, else "past". Dates are YYYY-MM-DD. */
export function activityStatus(date: string, today: string): "upcoming" | "past" {
  return date >= today ? "upcoming" : "past";
}

/** Today's date as YYYY-MM-DD in the visitor's time zone. */
export function todayIso(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
