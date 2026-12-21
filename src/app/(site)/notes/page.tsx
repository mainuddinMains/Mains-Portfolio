import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { NoteList } from "@/features/notes/note-list";
import { getTechNotes } from "@/lib/content";

export const metadata: Metadata = { title: "Tech notes" };

export default async function NotesPage() {
  const items = await getTechNotes();
  return (
    <Container className="space-y-8">
      <PageHeader
        title="Tech notes"
        description="What caught my eye in AI and systems, with my own take."
      />
      <NoteList items={items} />
    </Container>
  );
}
