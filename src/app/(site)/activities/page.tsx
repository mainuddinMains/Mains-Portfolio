import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ActivityList } from "@/features/activities/activity-list";
import { getActivities } from "@/lib/content";

export const metadata: Metadata = { title: "Activities" };

export default async function ActivitiesPage() {
  const items = await getActivities();
  return (
    <Container className="space-y-8">
      <PageHeader
        title="Activities"
        description="Workshops, meetups, conferences and what I'm up to."
      />
      <ActivityList items={items} />
    </Container>
  );
}
