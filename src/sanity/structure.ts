import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type { StructureResolver } from "sanity/structure";
import { singletonTypes } from "./schemas";

/** Document types with a drag-to-reorder list instead of the default list. */
const orderableTypes = new Set<string>(["project"]);

/** Studio sidebar: site settings as a singleton, projects (drag to reorder), then the rest. */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      orderableDocumentListDeskItem({
        type: "project",
        title: "Projects (drag to reorder)",
        S,
        context,
      }),
      ...S.documentTypeListItems().filter((item) => {
        const id = item.getId() ?? "";
        return !singletonTypes.has(id) && !orderableTypes.has(id);
      }),
    ]);
