import type { ActivityKind } from "@/domain/content";

export const activityKindLabel: Record<ActivityKind, string> = {
  workshop: "Workshop",
  meetup: "Tech meetup",
  conference: "Conference",
  demo: "Demo",
  community: "Community",
  other: "Activity",
};
